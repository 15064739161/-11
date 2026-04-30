package com.demo.product;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Entity
@Table(name = "pms_product") // pms = Product Management Service
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private BigDecimal price;
    private String category;
    private String campus;
    private Long sellerId;
    @Column(columnDefinition = "TEXT")
    private String description; // 完整的商品详细描述
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String imageUrl;


}