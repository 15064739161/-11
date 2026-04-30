package com.demo.campus;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class campusApplication {
    public static void main(String[] args) {
        SpringApplication.run(campusApplication.class, args);
    }
}