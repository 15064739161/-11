package com.demo.api;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class ProductDTO {
    private Long id;
    private String name;
    private String title;
    private BigDecimal price;
    private String category;
    private String campus;
    private String imageUrl;
    private Double recommendScore; // 推荐算法打分
}