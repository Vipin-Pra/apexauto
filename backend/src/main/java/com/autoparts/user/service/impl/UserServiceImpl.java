package com.autoparts.user.service.impl;

import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.user.dto.UpdateProfileRequestDTO;
import com.autoparts.user.dto.UserProfileDTO;
import com.autoparts.user.entity.User;
import com.autoparts.user.repository.UserRepository;
import com.autoparts.user.service.UserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileDTO getProfileByEmail(String email) {
        User user = getUserEntityByEmail(email);
        return toProfileDto(user);
    }

    @Override
    public UserProfileDTO updateProfile(String email, UpdateProfileRequestDTO dto) {
        User user = getUserEntityByEmail(email);
        user.setFullName(dto.getFullName().trim());
        if (dto.getPhone() != null) {
            user.setPhone(dto.getPhone().trim());
        }
        User updated = userRepository.save(user);
        return toProfileDto(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public User getUserEntityByEmail(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    @Override
    @Transactional(readOnly = true)
    public User getUserEntityById(Long id) {
        return userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + id));
    }

    private UserProfileDTO toProfileDto(User user) {
        return UserProfileDTO.builder()
            .id(user.getId())
            .fullName(user.getFullName())
            .email(user.getEmail())
            .phone(user.getPhone())
            .role(user.getRole())
            .build();
    }
}
