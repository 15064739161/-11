package com.demo.user;

import org.springframework.stereotype.Service;
import java.util.Optional;
import com.demo.api.CampusStudentDTO;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * 用户注册逻辑（单体模拟，实际通常在此处对密码进行 BCrypt 加密）
     */
    public boolean register(String username, String password, String campus, String studentId) {
        // 判断用户名是否已存在
        if (userRepository.findByUsername(username).isPresent()) {
            return false;
        }

        User user = new User();
        user.setUsername(username);
        user.setPassword(password); // 注意：生产环境此字段必须被加密！
        user.setCampus(campus);
        user.setStudentId(studentId);
        user.setRole("USER");
        user.setRealNameVerified(false);
        userRepository.save(user);
        return true;
    }

    /**
     * 普通账号密码登录
     */
    public User login(String username, String password) {
        Optional<User> userOpt = userRepository.findByUsername(username);
        // 如果用户存在且密码匹配
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            return userOpt.get();
        }
        return null;
    }

    /**
     * 接收校园认证中心 OAuth 回调，实现一键注册与登录
     */
    public User loginViaCampusAuth(String campusAuthCode) {
        // 1. 模拟 OAuth2 流程：用 authCode 请求学校开放 API 获取学生信息
        CampusStudentDTO studentInfo = mockCampusOpenAPI(campusAuthCode);
        if (studentInfo == null) {
            throw new RuntimeException("统一认证 Token(AuthCode) 失效或不合法！");
        }

        // 2. 检查系统中是否已经有该学号的用户
        String defaultUsername = "sys_" + studentInfo.getStudentId();
        Optional<User> existingUser = userRepository.findByUsername(defaultUsername);

        if (existingUser.isPresent()) {
            // 是老用户，直接放行登录
            return existingUser.get();
        } else {
            // 是第一次使用本平台的同学，全自动建档免密注册！
            User newUser = new User();
            newUser.setUsername(defaultUsername); // 系统自动分配账号名
            newUser.setPassword("OAUTH_NO_PASSWORD"); // OAuth 第三方登录不需要我们的系统密码
            newUser.setStudentId(studentInfo.getStudentId());
            newUser.setCampus(studentInfo.getCampusBranch());
            // 学校平台过来的肯定都是实名的身份
            newUser.setRealNameVerified(true);
            newUser.setRole("USER");
            return userRepository.save(newUser);
        }
    }

    /**
     * 模拟学校侧的开放接口响应
     */
    private CampusStudentDTO mockCampusOpenAPI(String code) {
        // 假设学校统一认证页面传回的 Auth Code 是 "STU_2021001"
        if (code != null && code.startsWith("STU_")) {
            CampusStudentDTO dto = new CampusStudentDTO();
            // 截取后缀当学号
            dto.setStudentId(code.replace("STU_", ""));
            dto.setRealName("认证同学_" + dto.getStudentId());
            dto.setCampusBranch(Long.parseLong(dto.getStudentId()) % 2 == 0 ? "主校区" : "医学院");
            return dto;
        }
        return null; // 非法 Code
    }
    /**
     * 更新用户个人扩展信息
     */
    public User updateUserProfile(Long userId, String campus, String phoneNumber, String bio) {
        User user = userRepository.findById(userId).orElse(null);
        if (user != null) {
            user.setCampus(campus);
            user.setPhoneNumber(phoneNumber);
            user.setBio(bio);
            return userRepository.save(user); // JPA 保存会自动更新记录
        }
        return null;
    }
}