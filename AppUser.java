package com.sportsphere.user;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity @Table(name="users")
public class AppUser {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=100) private String name;
    @Column(nullable=false,unique=true,length=160) private String email;
    @Column(nullable=false) private String passwordHash;
    @Column(nullable=false,length=30) private String role = "CUSTOMER";
    private LocalDateTime createdAt = LocalDateTime.now();

    protected AppUser() {}
    public AppUser(String name,String email,String passwordHash,String role) { this.name=name; this.email=email; this.passwordHash=passwordHash; this.role=role; }
    public Long getId(){return id;} public String getName(){return name;} public String getEmail(){return email;}
    public String getPasswordHash(){return passwordHash;} public String getRole(){return role;} public LocalDateTime getCreatedAt(){return createdAt;}
}
