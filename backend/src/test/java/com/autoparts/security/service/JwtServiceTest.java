package com.autoparts.security.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class JwtServiceTest {

    private JwtService jwtService;

    @BeforeEach
    void setUp() {
        String testSecret = "404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970";
        jwtService = new JwtService(testSecret, 900000L, 604800000L);
    }

    @Test
    void testGenerateAndValidateAccessToken() {
        String token = jwtService.generateAccessToken("customer@autoparts.com", "CUSTOMER", 1L);

        assertThat(token).isNotBlank();
        assertThat(jwtService.validateAccessToken(token)).isTrue();
        assertThat(jwtService.extractUsername(token)).isEqualTo("customer@autoparts.com");
    }

    @Test
    void testHashTokenProducesConsistentHash() {
        String rawToken = "sample-secret-refresh-token-string";
        String hash1 = jwtService.hashToken(rawToken);
        String hash2 = jwtService.hashToken(rawToken);

        assertThat(hash1).isNotBlank();
        assertThat(hash1).isEqualTo(hash2);
    }

    @Test
    void testValidateInvalidTokenReturnsFalse() {
        boolean valid = jwtService.validateAccessToken("invalid.jwt.token");
        assertThat(valid).isFalse();
    }

    @Test
    void testTokenVersionClaimIsEmbeddedAndExtracted() {
        String token = jwtService.generateAccessToken("customer@autoparts.com", "CUSTOMER", 1L, 4);
        assertThat(jwtService.extractTokenVersion(token)).isEqualTo(4);
    }
}
