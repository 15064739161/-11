package com.demo.product;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {
    // 根据商品ID查询留言，并按时间倒序排（最新的在最上面）
    List<Comment> findByProductIdOrderByIdDesc(Long productId);
}