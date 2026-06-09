package com.exptrack.controller;

import com.exptrack.dto.ExpenseDTO;
import com.exptrack.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expense/")
@CrossOrigin(origins = "http://localhost:5173")

public class ExpenseController {
    @Autowired
    private ExpenseService expenseService;
    @PostMapping
    public ResponseEntity<ExpenseDTO> saveExpense(@RequestBody ExpenseDTO expenseDTO){
        return expenseService.saveExpense(expenseDTO);
    }

    @GetMapping("api/expense/all/")
    public ResponseEntity<List<ExpenseDTO>> getAllExpenseDto(){
        return expenseService.getAllExpenses();
    }

    @DeleteMapping("{id}/")
    public ResponseEntity<ExpenseDTO> deleteExpenseDtoById(@PathVariable Long id){
        return expenseService.deleteById(id);
    }
}
