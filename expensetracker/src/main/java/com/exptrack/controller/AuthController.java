package com.exptrack.controller;

import com.exptrack.configuration.JwtUtil;
import com.exptrack.dto.LoginDTO;
import com.exptrack.dto.RegisterDTO;
import com.exptrack.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<RegisterDTO> register(@RequestBody RegisterDTO dto) {
        return ResponseEntity.ok(authService.register(dto));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO dto) {
        System.out.println(dto);
       com.exptrack.entity.User user
               = authService.login(dto);

        String token = jwtUtil.generateToken(
                user.getId(),
                user.getEmail());
        return ResponseEntity.ok(token);
    }
}
