package com.autoparts.user.dto;

import com.autoparts.user.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserProfileDTO {

    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private Role role;
}
