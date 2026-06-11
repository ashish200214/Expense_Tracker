package com.exptrack.controller;

import com.exptrack.dto.UserDTO;
import com.exptrack.entity.User;
import com.exptrack.mapper.UserMapper;
import com.exptrack.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user/")
public class UserController {
    @Autowired
    private UserRepo userRepository;
    @Autowired
    private UserMapper userMapper;
    @GetMapping
    public ResponseEntity<UserDTO> loadUser(Authentication authentication){
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(userMapper.toDTO(user));
        
    }
}
