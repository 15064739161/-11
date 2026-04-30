package com.demo.user; // 1. 修正了包名

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class UserApplication { // 2. 修正了类名，和文件名保持一致

    public static void main(String[] args) {
        // 3. 修正了这里，启动当前的用户服务类
        SpringApplication.run(UserApplication.class, args);
    }
}