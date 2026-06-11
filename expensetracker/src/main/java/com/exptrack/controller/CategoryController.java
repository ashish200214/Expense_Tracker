package com.exptrack.controller;

import com.exptrack.dto.CategoryDTO;
import com.exptrack.dto.ExpenseDTO;
import com.exptrack.service.CategoryService;
import com.exptrack.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins =  "http://localhost:5173")
@RequestMapping("/api/category/")
public class CategoryController {
    @Autowired
    private CategoryService categoryService;

    @Autowired
    private ExpenseService expenseService;
    @PostMapping
    public ResponseEntity<CategoryDTO> saveCategory(@RequestBody CategoryDTO categoryDTO){
        return categoryService.saveCategory(categoryDTO);
    }

    @GetMapping("specific/{id}")
    public ResponseEntity<List<ExpenseDTO>> getSpecificCategory(@PathVariable Long id){
        return expenseService.getExpenseByCategory(id);
    }

    @GetMapping
    public ResponseEntity<List<CategoryDTO>> getAllCategory(){
        return categoryService.getAllCategory();
    }

    @DeleteMapping("{id}")
    public ResponseEntity<CategoryDTO> deleteCategory(@PathVariable Long id){
        return categoryService.deleteCategoryById(id);
    }

    @PutMapping("{id}")
    public ResponseEntity<CategoryDTO> updateCategory(@RequestBody CategoryDTO dto, @PathVariable Long id){
        return categoryService.updateCategoryDto(dto,id);
    }

}
