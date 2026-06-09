package com.exptrack.dto;

import jakarta.persistence.OneToMany;
import lombok.Data;

@Data
public class CategoryDTO {
    private Long id;
    private String title;
    private String description;

}
