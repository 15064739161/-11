package com.demo.campus.test;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/campus") // 👈 注意这个前缀路径
public class TestController {

    @GetMapping("/hello")
    public String sayHello() {
        return "你好呀！我是 Campus 微服务，我收到了你的召唤，网关转发成功啦！";
    }
}