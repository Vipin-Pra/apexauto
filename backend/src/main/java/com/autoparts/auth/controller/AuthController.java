package com.autoparts.auth.controller;

import com.autoparts.auth.dto.LoginRequestDTO;
import com.autoparts.auth.dto.RefreshTokenRequestDTO;
import com.autoparts.auth.dto.RegisterRequestDTO;
import com.autoparts.auth.dto.TokenResponseDTO;
import com.autoparts.auth.service.AuthService;
import com.autoparts.dto.response.ApiResponseDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@Tag(name = "Authentication", description = "User registration, authentication, and token management")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @Operation(summary = "Register a new customer account")
    public ResponseEntity<ApiResponseDTO<TokenResponseDTO>> register(
        @Valid @RequestBody RegisterRequestDTO request
    ) {
        TokenResponseDTO tokens = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(ApiResponseDTO.ok("User registered successfully", tokens));
    }

    @PostMapping("/login")
    @Operation(summary = "Login with credentials to receive JWT access and refresh tokens")
    public ResponseEntity<ApiResponseDTO<TokenResponseDTO>> login(
        @Valid @RequestBody LoginRequestDTO request
    ) {
        TokenResponseDTO tokens = authService.login(request);
        return ResponseEntity.ok(ApiResponseDTO.ok("Login successful", tokens));
    }

    @PostMapping("/refresh")
    @Operation(summary = "Rotate refresh token and obtain a new JWT access token")
    public ResponseEntity<ApiResponseDTO<TokenResponseDTO>> refresh(
        @Valid @RequestBody RefreshTokenRequestDTO request
    ) {
        TokenResponseDTO tokens = authService.refresh(request);
        return ResponseEntity.ok(ApiResponseDTO.ok("Token refreshed successfully", tokens));
    }

    @PostMapping("/logout")
    @Operation(summary = "Logout and revoke active refresh tokens for user session")
    public ResponseEntity<ApiResponseDTO<String>> logout(
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        if (userDetails != null) {
            authService.logout(userDetails.getUsername());
        }
        return ResponseEntity.ok(ApiResponseDTO.ok("Logged out successfully", null));
    }
}
