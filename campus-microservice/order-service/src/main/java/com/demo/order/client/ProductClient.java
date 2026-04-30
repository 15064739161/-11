package com.demo.order.client; // 根据你实际的包名来

import com.demo.api.ProductDTO; // 这里就用上了咱们之前抽出来的公共 DTO 啦！
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

// @FeignClient 的 name 属性，必须是你要调用的服务在 Nacos 里的名字！
@FeignClient(name = "product-service")
public interface ProductClient {

    /**
     * 假设你的 product-service 里有一个根据 ID 查询商品的接口，路径是 /api/product/{id}
     * 你只要把它的方法签名原封不动抄过来就行了！
     */
    @GetMapping("/api/product/{id}")
    ProductDTO getProductById(@PathVariable("id") Long id);

    // 如果想要扣除库存，同理也写在这里，映射好对方的接口路径 @PostMapping(...) 等等
}