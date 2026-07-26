package com.fitai.backend.controller;

import com.fitai.backend.model.UserProfile;
import com.fitai.backend.service.UserProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/profile")
public class UserProfileController {

    @Autowired
    private UserProfileService userProfileService;

    @GetMapping
    public ResponseEntity<UserProfile> getProfile() {
        UserProfile profile = userProfileService.getProfile();
        return ResponseEntity.ok(profile);
    }

    @PutMapping
    public ResponseEntity<UserProfile> updateProfile(@RequestBody UserProfile updatedProfile) {
        UserProfile saved = userProfileService.updateProfile(updatedProfile);
        return ResponseEntity.ok(saved);
    }
}
