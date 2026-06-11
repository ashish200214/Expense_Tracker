package com.exptrack.dto;

import com.exptrack.entity.Category;
import com.exptrack.entity.PaymentType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

import java.time.LocalDate;
@Data
public class ExpenseDTO {
    private Long id;
    private String title;
    private Double amount;
    private Long categoryId;
    private LocalDate date;
    private String description;
    private Long userId;
    private PaymentType paymentType;
}

