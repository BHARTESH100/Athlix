package com.sportsphere.auth;

import com.sportsphere.security.JwtService;
import com.sportsphere.user.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @RequestMapping("/api/v1/auth")
public class AuthController {
    private final UserRepository users; private final PasswordEncoder encoder; private final JwtService jwt;
    public AuthController(UserRepository users,PasswordEncoder encoder,JwtService jwt){this.users=users;this.encoder=encoder;this.jwt=jwt;}

    public record RegisterRequest(@NotBlank @Size(max=100) String name,@Email @NotBlank String email,@NotBlank @Size(min=8,max=100) String password) {}
    public record LoginRequest(@Email @NotBlank String email,@NotBlank String password) {}
    public record AuthResponse(String token,Long id,String name,String email,String role) {}

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        String email=request.email().trim().toLowerCase();
        if(users.existsByEmail(email)) return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message","Email is already registered"));
        AppUser user=users.save(new AppUser(request.name().trim(),email,encoder.encode(request.password()),"CUSTOMER"));
        return ResponseEntity.status(HttpStatus.CREATED).body(response(user));
    }
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        return users.findByEmail(request.email().trim().toLowerCase())
            .filter(u->encoder.matches(request.password(),u.getPasswordHash()))
            .<ResponseEntity<?>>map(u->ResponseEntity.ok(response(u)))
            .orElseGet(()->ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message","Invalid email or password")));
    }
    private AuthResponse response(AppUser u){return new AuthResponse(jwt.generate(u.getEmail()),u.getId(),u.getName(),u.getEmail(),u.getRole());}
}
