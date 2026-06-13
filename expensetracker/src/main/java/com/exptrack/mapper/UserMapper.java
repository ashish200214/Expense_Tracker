package com.exptrack.mapper;

import com.exptrack.dto.UserDTO;
import com.exptrack.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {
    public UserDTO toDTO(User user) {
        UserDTO userDTO = new UserDTO();
        userDTO.setEmail(user.getEmail());
        userDTO.setMobileNo(user.getMobileNo());
        userDTO.setName(user.getName());
        userDTO.setProfilePhoto(user.getProfilePhoto());
        return userDTO;
    }
}
