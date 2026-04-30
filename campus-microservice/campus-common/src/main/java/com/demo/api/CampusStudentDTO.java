package com.demo.api;

import lombok.Data;

@Data
public class CampusStudentDTO {
    private String studentId;     // 学号
    private String realName;      // 真实姓名 (学校系统自带)
    private String campusBranch;  // 所在校区 (学校系统自带)
}