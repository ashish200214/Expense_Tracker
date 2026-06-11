package com.exptrack.mapper;

import com.exptrack.dto.ExpenseDTO;
import com.exptrack.entity.Category;
import com.exptrack.entity.Expense;
import com.exptrack.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class ExpenseMapper {
    @Autowired
    private CategoryService categoryService;
    public ExpenseDTO toDto(Expense expense){
        ExpenseDTO dto = new ExpenseDTO();
        dto.setId(expense.getId());
        dto.setDescription(expense.getDescription());
        dto.setAmount(expense.getAmount());
        dto.setDate(expense.getDate());
        dto.setTitle(expense.getTitle());
        dto.setCategoryId(expense.getCategory().getId());
        dto.setUserId(expense.getUserId());
        dto.setPaymentType(expense.getPaymentType());
        return dto;
    }
    public Expense toEntity(ExpenseDTO expenseDTO){
        Expense expense = new Expense();
        expense.setId(expenseDTO.getId());
        expense.setDate(expenseDTO.getDate());
        Category category = categoryService.getCategoryById(expenseDTO.getCategoryId());
        expense.setCategory(category);
        expense.setDescription(expenseDTO.getDescription());
        expense.setAmount(expenseDTO.getAmount());
        expense.setTitle(expenseDTO.getTitle());
        expense.setUserId(expenseDTO.getUserId());
        expense.setPaymentType(expenseDTO.getPaymentType());
        return expense;
    }

}
