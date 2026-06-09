package com.exptrack.mapper;

import com.exptrack.dto.CategoryDTO;
import com.exptrack.entity.Category;
import org.springframework.stereotype.Component;

@Component
public class CategoryMapper {
    public Category toEntity(CategoryDTO dto){
        Category category = new Category();
        category.setId(dto.getId());
        category.setTitle(dto.getTitle());
        category.setDescription(dto.getDescription());
        return category;
    }

    public CategoryDTO toDto(Category category){
        CategoryDTO dto = new CategoryDTO();
        dto.setId(category.getId());
        dto.setDescription(category.getDescription());
        dto.setTitle(category.getTitle());
        return dto;
    }
}
