package com.demo.product;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "pms_comment") // 商品留言表
public class Comment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long productId; // 关联的商品
    private Long userId;    // 留言人ID
    private String username; // 留言人昵称 (冗余字段方便网页直出渲染)

    @Column(columnDefinition = "TEXT")
    private String content; // 留言内容

    private String createTime; // 留言时间 (用字符串保存方便展示)
}