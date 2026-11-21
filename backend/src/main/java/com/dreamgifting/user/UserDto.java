package com.dreamgifting.user;

import java.util.UUID;

public record UserDto(UUID id, String email, String fullName, Role role, boolean emailVerified) {
    public static UserDto from(User u) {
        return new UserDto(u.getId(), u.getEmail(), u.getFullName(), u.getRole(), u.isEmailVerified());
    }
}
