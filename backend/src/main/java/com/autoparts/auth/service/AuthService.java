package com.autoparts.auth.service;

import com.autoparts.auth.dto.LoginRequestDTO;
import com.autoparts.auth.dto.RefreshTokenRequestDTO;
import com.autoparts.auth.dto.RegisterRequestDTO;
import com.autoparts.auth.dto.TokenResponseDTO;

public interface AuthService {

    TokenResponseDTO register(RegisterRequestDTO request);

    TokenResponseDTO login(LoginRequestDTO request);

    TokenResponseDTO refresh(RefreshTokenRequestDTO request);

    void logout(String email);
}
