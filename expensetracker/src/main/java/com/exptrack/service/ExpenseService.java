package com.exptrack.service;

import com.exptrack.dto.ExpenseDTO;
import com.exptrack.entity.Category;
import com.exptrack.entity.Expense;
import com.exptrack.mapper.ExpenseMapper;
import com.exptrack.repository.CategoryRepository;
import com.exptrack.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExpenseService {
@Autowired
private ExpenseRepository expenseRepository;

@Autowired
private CategoryRepository categoryRepository;
@Autowired
private ExpenseMapper expenseMapper;
    public ResponseEntity<ExpenseDTO> saveExpense(ExpenseDTO expenseDTO) {
        Expense expense = expenseMapper.toEntity(expenseDTO);
         expenseRepository.save(expense);
         return ResponseEntity.ok(expenseDTO);
    }

    public ResponseEntity<List<ExpenseDTO>> getAllExpenses() {
        List<Expense> expenses=expenseRepository.findAll();

        List<ExpenseDTO> expenseDTOS=expenses.stream().map((expense)->{
            return expenseMapper.toDto(expense);
        }).toList();
        return ResponseEntity.ok(expenseDTOS);
    }

    public ResponseEntity<ExpenseDTO> deleteById(Long id) {
        Expense expense = expenseRepository.findById(id).orElseThrow(()->new RuntimeException("expense doesn't exist"));
        expenseRepository.deleteById(id);
        return ResponseEntity.ok(expenseMapper.toDto(expense));
    }

    public ResponseEntity<ExpenseDTO> updateExpense(Long id, ExpenseDTO expenseDTO){
         expenseRepository.findById(id).orElseThrow(()->new RuntimeException("Expense Id doesn't exist"));
        expenseRepository.save(expenseMapper.toEntity(expenseDTO));
        return ResponseEntity.ok(expenseDTO);
    }

    public ResponseEntity<List<ExpenseDTO>> getExpenseByCategory(Long id){
        List<ExpenseDTO> dtos=expenseRepository.findByCategoryId(id).stream().
                map((expense)->{
                    return expenseMapper.toDto(expense);
                }).toList();
        return ResponseEntity.ok(dtos);


    }
}
