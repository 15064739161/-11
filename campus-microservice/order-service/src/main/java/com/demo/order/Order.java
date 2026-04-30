package com.demo.order;
import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "oms_order") // oms = Order Management Service
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String orderSn; // 订单号
    private Long productId;
    private Long buyerId;
    private Long sellerId;
    private BigDecimal amount;
    private Integer status; // 0:待支付 1:待当面交易 2:已完成 3:已取消
    private LocalDateTime appointmentTime; // 预约线下交易时间
    private String appointmentLocation; // 线下交易地点
}