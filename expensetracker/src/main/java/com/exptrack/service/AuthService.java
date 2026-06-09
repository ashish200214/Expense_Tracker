package com.exptrack.service;

import com.exptrack.dto.LoginDTO;
import com.exptrack.dto.RegisterDTO;
import com.exptrack.entity.User;
import com.exptrack.mapper.ExpenseMapper;
import com.exptrack.mapper.RegisterMapper;
import com.exptrack.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired
    private UserRepo userRepo;

    @Autowired
    private RegisterMapper registerMapper;
    @Autowired
    private PasswordEncoder passwordEncoder;

    public User login(LoginDTO dto) {

        User user = userRepo
                .findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email"));

        boolean match = passwordEncoder.matches(
                dto.getPassword(),
                user.getPassword()
        );

        if (!match) {
            throw new RuntimeException("Invalid password");
        }

        return user;
    }

    public RegisterDTO register(RegisterDTO dto){
        User user = new User();
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setRole("ROLE_USER");
        user.setName(dto.getName());
        user.setMobileNo(dto.getMobileNo());
        userRepo.save(user);

        return  registerMapper.toDTO(user);

    }
}
