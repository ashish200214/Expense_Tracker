package com.exptrack.service;

import com.exptrack.dto.CategoryDTO;
import com.exptrack.entity.Category;
import com.exptrack.mapper.CategoryMapper;
import com.exptrack.repository.CategoryRepository;
import com.exptrack.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;
import java.util.Optional;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepository categoryRepository;
    @Autowired
    private ExpenseRepository expenseRepository;
    @Autowired
    private CategoryMapper categoryMapper;
    public Category getCategoryById(Long categoryId){
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category ID doesn't exist"));
    }

    public ResponseEntity<CategoryDTO> saveCategory(CategoryDTO categoryDTO){
        categoryRepository.save(categoryMapper.toEntity(categoryDTO));
        return ResponseEntity.ok(categoryDTO);
    }

    public ResponseEntity<CategoryDTO> deleteCategoryById(Long id) {
        com.exptrack.entity.Category category =categoryRepository.findById(id).orElseThrow(()->new RuntimeException("Category ID doesn't exist"));
        categoryRepository.deleteById(id);
        return ResponseEntity.ok(categoryMapper.toDto(category));
    }

    public ResponseEntity<List<CategoryDTO>> getAllCategory(){
        List<Category> categories= categoryRepository.findAll();

        List<CategoryDTO> dtos=categories.stream().map((category)->{
            return categoryMapper.toDto(category);
        }).toList();
        return ResponseEntity.ok(dtos);
    }

    public ResponseEntity<CategoryDTO> updateCategoryDto(@RequestBody CategoryDTO categoryDTO,Long id){
        Category category= categoryRepository.findById(id).orElseThrow(()->new RuntimeException("Category ID doesn't exist"));
       categoryRepository.save(categoryMapper.toEntity(categoryDTO));
        return ResponseEntity.ok(categoryDTO);
    }
}
