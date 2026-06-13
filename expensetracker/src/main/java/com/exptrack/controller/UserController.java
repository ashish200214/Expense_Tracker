package com.exptrack.controller;

import com.exptrack.dto.UserDTO;
import com.exptrack.entity.User;
import com.exptrack.mapper.UserMapper;
import com.exptrack.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;

@RestController
@RequestMapping("/api/user/")
public class UserController {
    @Autowired
    private UserRepo userRepository;
    @Autowired
    private UserMapper userMapper;
    private static final String UPLOAD_DIR = System.getProperty("user.home") + "/profile/";

    @GetMapping
    public ResponseEntity<UserDTO> loadUser(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(userMapper.toDTO(user));
    }

    @PutMapping
    public ResponseEntity<String> updateUser(@RequestBody UserDTO userDTO, Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setMobileNo(userDTO.getMobileNo());
        user.setName(userDTO.getName());
        userRepository.save(user);
        return ResponseEntity.ok("User Updated");
    }

    @PostMapping("uploadProfile/")
    public ResponseEntity<String> uploadProfilePhoto(@RequestParam("image") MultipartFile image, Authentication authentication) throws IOException {
        File directory = new File(UPLOAD_DIR);
        if (!directory.exists()) {
            directory.mkdirs();
        }
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        String fileName = image.getOriginalFilename();
        File destination = new File(UPLOAD_DIR + fileName);
        image.transferTo(destination);
        user.setProfilePhoto(fileName);
        userRepository.save(user);
        return ResponseEntity.ok("Image Uploaded Successfully");
    }

    @GetMapping("profileImg/{filename}")
    public ResponseEntity<byte[]> getProfileImage(@PathVariable String filename) throws IOException {
        File file = new File(UPLOAD_DIR + filename);
        if (!file.exists()) {
            return ResponseEntity.notFound().build();
        }
        byte[] bytes = Files.readAllBytes(file.toPath());
        String contentType = Files.probeContentType(file.toPath());
        if (contentType == null) contentType = "application/octet-stream";
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, contentType)
                .body(bytes);
    }
}
