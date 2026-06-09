package com.exptrack.dto;

import lombok.Data;

@Data
public class RegisterDTO {
    private Long id;
    private String email;
    private String password;
    private String role;
    private String name;
    private String mobileNo;
}
