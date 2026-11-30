package com.autoparts.user.service;

import com.autoparts.user.dto.UpdateProfileRequestDTO;
import com.autoparts.user.dto.UserProfileDTO;
import com.autoparts.user.entity.User;

public interface UserService {

    UserProfileDTO getProfileByEmail(String email);

    UserProfileDTO updateProfile(String email, UpdateProfileRequestDTO dto);

    User getUserEntityByEmail(String email);

    User getUserEntityById(Long id);
}
