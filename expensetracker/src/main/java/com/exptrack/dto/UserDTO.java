package com.exptrack.dto;

import jakarta.persistence.Column;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class UserDTO {
    private String mobileNo;
    private String name;
    private String email;
    private MultipartFile profilePhoto;
}
