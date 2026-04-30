package com.demo.user;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "ums_user") // ums = User Management Service
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String password;
    private String campus; // 所属校区
    private String studentId; // 学号
    private boolean isRealNameVerified; // 是否实名认证
    private String role; // 权限分配：USER, ADMIN
    private String phoneNumber;
    private String bio; // 个人简介签名
    @Column(columnDefinition = "int default 100") // 默认满分100分
    private Integer reputationScore = 100;
}