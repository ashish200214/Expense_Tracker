package com.exptrack.controller;

import com.exptrack.dto.ExpenseDTO;
import com.exptrack.entity.Expense;
import com.exptrack.entity.User;
import com.exptrack.mapper.ExpenseMapper;
import com.exptrack.repository.UserRepo;
import com.exptrack.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expense/")
@CrossOrigin(origins = "http://localhost:5173")

public class ExpenseController {
    @Autowired
    private ExpenseService expenseService;
    @Autowired
    private UserRepo userRepository;
    @Autowired
    private ExpenseMapper expenseMapper;
    @PostMapping
    public ResponseEntity<ExpenseDTO> saveExpense(@RequestBody ExpenseDTO expenseDTO, Authentication authentication){
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        expenseDTO.setUserId(user.getId());
        System.out.println(expenseDTO);
        return expenseService.saveExpense(expenseDTO);

    }

    @GetMapping("all/")
    public ResponseEntity<List<ExpenseDTO>> getAllExpenseDto(){
        return expenseService.getAllExpenses();
    }

    @DeleteMapping("{id}/")
    public ResponseEntity<ExpenseDTO> deleteExpenseDtoById(@PathVariable Long id){
        return expenseService.deleteById(id);
    }
}
