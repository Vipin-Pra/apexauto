package com.autoparts.user.controller;

import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.user.dto.UpdateProfileRequestDTO;
import com.autoparts.user.dto.UserProfileDTO;
import com.autoparts.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/users")
@Tag(name = "User Profile", description = "Customer profile management endpoints")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    @Operation(summary = "Get current authenticated customer profile")
    public ResponseEntity<ApiResponseDTO<UserProfileDTO>> getProfile(
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        UserProfileDTO profile = userService.getProfileByEmail(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponseDTO.ok(profile));
    }

    @PutMapping("/profile")
    @Operation(summary = "Update current authenticated customer profile")
    public ResponseEntity<ApiResponseDTO<UserProfileDTO>> updateProfile(
        @AuthenticationPrincipal UserDetails userDetails,
        @Valid @RequestBody UpdateProfileRequestDTO dto
    ) {
        UserProfileDTO updated = userService.updateProfile(userDetails.getUsername(), dto);
        return ResponseEntity.ok(ApiResponseDTO.ok("Profile updated successfully", updated));
    }
}
