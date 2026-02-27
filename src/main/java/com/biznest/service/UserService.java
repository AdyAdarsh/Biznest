package com.biznest.service;

import com.biznest.dto.AuthResponse;
import com.biznest.dto.UserDTO;
import java.util.List;

import org.springframework.lang.NonNull;

public interface UserService {

    AuthResponse authenticate(String email, String password);

    UserDTO register(UserDTO userDTO);

    List<UserDTO> getAllUsers();

    UserDTO getUserById(Long id);

    UserDTO updateUser(Long id, UserDTO userDTO);

    void deleteUser(Long id);

    List<UserDTO> getUsersByRole(String role);

    void approveUser(@NonNull Long id);

    void assignUserToBusiness(@NonNull Long userId, @NonNull Long businessId);
}