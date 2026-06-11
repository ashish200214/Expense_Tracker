package com.exptrack.repository;

import com.exptrack.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense,Long> {

//    @Query("SELECT e FROM Expense e WHERE e.category.id = :categoryId")
//    List<Expense> findExpenseByCategoryId(Long categoryId);

    List<Expense> findByCategoryId(Long categoryId);
}
