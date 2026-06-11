package com.exptrack.dto;

import jakarta.persistence.Column;
import lombok.Data;

@Data
public class UserDTO {
    private String mobileNo;
    private String name;
    private String email;

}
