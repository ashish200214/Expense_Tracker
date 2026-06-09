package com.exptrack.mapper;

import com.exptrack.dto.RegisterDTO;
import com.exptrack.entity.User;
import org.springframework.stereotype.Component;

@Component
public class RegisterMapper {
    public User toEntity(RegisterDTO dto){
        User user = new User();
        user.setRole(dto.getRole());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setMobileNo(dto.getMobileNo());
        user.setName(dto.getName());
        return user;
    }
    public RegisterDTO toDTO(User user){
        RegisterDTO dto = new RegisterDTO();
        dto.setId(user.getId());
        dto.setEmail(user.getEmail());
        dto.setPassword(user.getPassword());
        dto.setRole(user.getRole());
        dto.setName(user.getName());
        dto.setMobileNo(user.getMobileNo());
        return dto;
    }
}
