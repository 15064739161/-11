package com.demo.order;

import com.demo.api.ProductDTO;
import com.demo.order.client.ProductClient; // 导入刚写的接口
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    // 1. 注入咱们用 OpenFeign 写的伪装者
    @Autowired
    private ProductClient productClient;

    public void createOrder(Long productId, Long userId) {

        // 2. 就像调用本地的普通的 Java 方法一样调用它！
        // 底层里，OpenFeign 会悄悄去 Nacos 查到 product-service 的 IP（比如 127.0.0.1:8081）
        // 然后帮你向 http://127.0.0.1:8081/api/product/{productId} 发送一个真正的 HTTP 请求！
        System.out.println("准备发网络请求去取商品信息了...");
        ProductDTO productDTO = productClient.getProductById(productId);

        if (productDTO != null) {
            System.out.println("太神奇了，取到其他服务的数据了！商品名称是：" + productDTO.getName());
            // 继续写你接下来的订单生成逻辑和存库代码
            // ...
        } else {
            System.out.println("该商品不存在！");
        }
    }
}