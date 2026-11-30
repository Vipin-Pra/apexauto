package com.autoparts.auth.service;

import com.autoparts.auth.dto.LoginRequestDTO;
import com.autoparts.auth.dto.RefreshTokenRequestDTO;
import com.autoparts.auth.dto.RegisterRequestDTO;
import com.autoparts.auth.dto.TokenResponseDTO;
import com.autoparts.auth.entity.RefreshToken;
import com.autoparts.auth.repository.RefreshTokenRepository;
import com.autoparts.auth.service.impl.AuthServiceImpl;
import com.autoparts.exception.BadRequestException;
import com.autoparts.exception.ConflictException;
import com.autoparts.security.service.JwtService;
import com.autoparts.user.entity.Role;
import com.autoparts.user.entity.User;
import com.autoparts.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.Instant;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private RefreshTokenRepository refreshTokenRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthServiceImpl(userRepository, refreshTokenRepository, passwordEncoder, jwtService);
    }

    @Test
    void testRegisterSuccess() {
        RegisterRequestDTO request = RegisterRequestDTO.builder()
            .fullName("Jane Doe")
            .email("jane@example.com")
            .password("Password123")
            .phone("1234567890")
            .build();

        when(userRepository.existsByEmail("jane@example.com")).thenReturn(false);
        when(passwordEncoder.encode("Password123")).thenReturn("encodedPassword");

        User savedUser = User.builder()
            .id(1L)
            .fullName("Jane Doe")
            .email("jane@example.com")
            .password("encodedPassword")
            .role(Role.CUSTOMER)
            .enabled(true)
            .build();

        when(userRepository.save(any(User.class))).thenReturn(savedUser);
        when(jwtService.generateAccessToken("jane@example.com", "CUSTOMER", 1L, 0)).thenReturn("access-token-123");
        when(jwtService.generateRefreshTokenString()).thenReturn("refresh-token-raw");
        when(jwtService.hashToken("refresh-token-raw")).thenReturn("hashed-refresh-token");
        when(jwtService.getRefreshTokenExpirationMs()).thenReturn(604800000L);
        when(jwtService.getAccessTokenExpirationSeconds()).thenReturn(900L);

        TokenResponseDTO response = authService.register(request);

        assertThat(response.getAccessToken()).isEqualTo("access-token-123");
        assertThat(response.getRefreshToken()).isEqualTo("refresh-token-raw");
        assertThat(response.getTokenType()).isEqualTo("Bearer");
    }

    @Test
    void testRegisterDuplicateEmailThrowsConflict() {
        RegisterRequestDTO request = RegisterRequestDTO.builder()
            .fullName("John Doe")
            .email("existing@example.com")
            .password("Password123")
            .build();

        when(userRepository.existsByEmail("existing@example.com")).thenReturn(true);

        assertThrows(ConflictException.class, () -> authService.register(request));
    }

    @Test
    void testLoginSuccess() {
        LoginRequestDTO request = LoginRequestDTO.builder()
            .email("john@example.com")
            .password("CorrectPassword")
            .build();

        User user = User.builder()
            .id(1L)
            .email("john@example.com")
            .password("hashedPassword")
            .role(Role.CUSTOMER)
            .enabled(true)
            .build();

        when(userRepository.findByEmail("john@example.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("CorrectPassword", "hashedPassword")).thenReturn(true);
        when(jwtService.generateAccessToken("john@example.com", "CUSTOMER", 1L, 0)).thenReturn("valid-jwt");
        when(jwtService.generateRefreshTokenString()).thenReturn("raw-refresh");
        when(jwtService.hashToken("raw-refresh")).thenReturn("hashed-refresh");
        when(jwtService.getRefreshTokenExpirationMs()).thenReturn(604800000L);
        when(jwtService.getAccessTokenExpirationSeconds()).thenReturn(900L);

        TokenResponseDTO response = authService.login(request);

        assertThat(response.getAccessToken()).isEqualTo("valid-jwt");
    }

    @Test
    void testLoginInvalidCredentialsThrowsBadRequest() {
        LoginRequestDTO request = LoginRequestDTO.builder()
            .email("john@example.com")
            .password("WrongPassword")
            .build();

        User user = User.builder()
            .id(1L)
            .email("john@example.com")
            .password("hashedPassword")
            .enabled(true)
            .build();

        when(userRepository.findByEmail("john@example.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("WrongPassword", "hashedPassword")).thenReturn(false);

        assertThrows(BadRequestException.class, () -> authService.login(request));
    }

    @Test
    void testRefreshTokenRotationSuccess() {
        RefreshTokenRequestDTO request = RefreshTokenRequestDTO.builder()
            .refreshToken("valid-raw-refresh")
            .build();

        User user = User.builder()
            .id(1L)
            .email("john@example.com")
            .role(Role.CUSTOMER)
            .enabled(true)
            .build();

        RefreshToken storedToken = RefreshToken.builder()
            .id(10L)
            .user(user)
            .tokenHash("hashed-refresh-token")
            .revoked(false)
            .expiresAt(Instant.now().plusSeconds(3600))
            .build();

        when(jwtService.hashToken("valid-raw-refresh")).thenReturn("hashed-refresh-token");
        when(refreshTokenRepository.findByTokenHash("hashed-refresh-token")).thenReturn(Optional.of(storedToken));
        when(jwtService.generateAccessToken("john@example.com", "CUSTOMER", 1L, 0)).thenReturn("new-access-token");
        when(jwtService.generateRefreshTokenString()).thenReturn("new-raw-refresh");
        when(jwtService.hashToken("new-raw-refresh")).thenReturn("new-hashed-refresh");
        when(jwtService.getRefreshTokenExpirationMs()).thenReturn(604800000L);
        when(jwtService.getAccessTokenExpirationSeconds()).thenReturn(900L);

        TokenResponseDTO response = authService.refresh(request);

        assertThat(response.getAccessToken()).isEqualTo("new-access-token");
        assertThat(storedToken.getRevoked()).isTrue();
    }

    @Test
    void testRefreshTokenReuseRevokesAllSessions() {
        RefreshTokenRequestDTO request = RefreshTokenRequestDTO.builder()
            .refreshToken("reused-refresh-token")
            .build();

        User user = User.builder().id(5L).email("user@example.com").build();
        RefreshToken revokedToken = RefreshToken.builder()
            .id(12L)
            .user(user)
            .revoked(true)
            .expiresAt(Instant.now().plusSeconds(3600))
            .build();

        when(jwtService.hashToken("reused-refresh-token")).thenReturn("hash-123");
        when(refreshTokenRepository.findByTokenHash("hash-123")).thenReturn(Optional.of(revokedToken));

        assertThrows(BadRequestException.class, () -> authService.refresh(request));
        verify(refreshTokenRepository).revokeAllByUserId(5L);
    }

    @Test
    void testLogoutIncrementsTokenVersionAndRevokesRefreshTokens() {
        User user = User.builder()
            .id(7L)
            .email("logout@example.com")
            .tokenVersion(2)
            .build();

        when(userRepository.findByEmail("logout@example.com")).thenReturn(Optional.of(user));

        authService.logout("logout@example.com");

        assertThat(user.getTokenVersion()).isEqualTo(3);
        verify(userRepository).save(user);
        verify(refreshTokenRepository).revokeAllByUserId(7L);
    }
}
