package com.autoparts.auth.service.impl;

import com.autoparts.auth.dto.LoginRequestDTO;
import com.autoparts.auth.dto.RefreshTokenRequestDTO;
import com.autoparts.auth.dto.RegisterRequestDTO;
import com.autoparts.auth.dto.TokenResponseDTO;
import com.autoparts.auth.entity.RefreshToken;
import com.autoparts.auth.repository.RefreshTokenRepository;
import com.autoparts.auth.service.AuthService;
import com.autoparts.exception.BadRequestException;
import com.autoparts.exception.ConflictException;
import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.security.service.JwtService;
import com.autoparts.user.entity.Role;
import com.autoparts.user.entity.User;
import com.autoparts.user.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
@Transactional
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthServiceImpl(
            UserRepository userRepository,
            RefreshTokenRepository refreshTokenRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Override
    public TokenResponseDTO register(RegisterRequestDTO request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new ConflictException("User already registered with email: " + normalizedEmail);
        }

        User user = User.builder()
                .fullName(request.getFullName().trim())
                .email(normalizedEmail)
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone() != null ? request.getPhone().trim() : null)
                .role(Role.CUSTOMER)
                .enabled(true)
                .build();

        User savedUser = userRepository.save(user);
        return generateTokensAndSave(savedUser);
    }

    @Override
    public TokenResponseDTO login(LoginRequestDTO request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new BadRequestException("Invalid email or password credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadRequestException("Invalid email or password credentials");
        }

        if (!Boolean.TRUE.equals(user.getEnabled())) {
            throw new BadRequestException("Invalid email or password credentials");
        }

        return generateTokensAndSave(user);
    }

    @Override
    public TokenResponseDTO refresh(RefreshTokenRequestDTO request) {
        String rawToken = request.getRefreshToken().trim();
        String tokenHash = jwtService.hashToken(rawToken);

        RefreshToken storedToken = refreshTokenRepository.findByTokenHash(tokenHash)
                .orElseThrow(() -> new BadRequestException("Invalid or revoked refresh token"));

        User user = storedToken.getUser();

        if (Boolean.TRUE.equals(storedToken.getRevoked())) {
            refreshTokenRepository.revokeAllByUserId(user.getId());
            throw new BadRequestException("Refresh token reuse detected. All sessions revoked for security.");
        }

        if (storedToken.getExpiresAt().isBefore(Instant.now())) {
            storedToken.setRevoked(true);
            refreshTokenRepository.save(storedToken);
            throw new BadRequestException("Refresh token has expired. Please login again.");
        }

        storedToken.setRevoked(true);
        refreshTokenRepository.save(storedToken);

        return generateTokensAndSave(user);
    }

    @Override
    public void logout(String email) {
        User user = userRepository.findByEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));

        int currentVersion = user.getTokenVersion() != null ? user.getTokenVersion() : 0;
        user.setTokenVersion(currentVersion + 1);
        userRepository.save(user);

        refreshTokenRepository.revokeAllByUserId(user.getId());
    }

    private TokenResponseDTO generateTokensAndSave(User user) {
        int tokenVersion = user.getTokenVersion() != null ? user.getTokenVersion() : 0;
        String accessToken = jwtService.generateAccessToken(
                user.getEmail(), user.getRole().name(), user.getId(), tokenVersion);
        String rawRefreshToken = jwtService.generateRefreshTokenString();
        String refreshTokenHash = jwtService.hashToken(rawRefreshToken);

        Instant expiresAt = Instant.now().plusMillis(jwtService.getRefreshTokenExpirationMs());

        RefreshToken refreshToken = RefreshToken.builder()
                .user(user)
                .tokenHash(refreshTokenHash)
                .revoked(false)
                .expiresAt(expiresAt)
                .build();

        refreshTokenRepository.save(refreshToken);

        return TokenResponseDTO.builder()
                .accessToken(accessToken)
                .refreshToken(rawRefreshToken)
                .tokenType("Bearer")
                .expiresIn(jwtService.getAccessTokenExpirationSeconds())
                .build();
    }
}
