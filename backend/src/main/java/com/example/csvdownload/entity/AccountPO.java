package com.example.csvdownload.entity;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 账户实体类
 * 对应表 t_account
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AccountPO {
    
    private Long id;
    
    private String accountNo;
    
    private Long userId;
    
    private String accountType;
    
    /**
     * 余额，使用 BigDecimal 保证精度
     * 数据库类型: DECIMAL(20, 4)
     */
    private BigDecimal balance;
    
    private String currency;
    
    /**
     * 状态: 1-正常, 0-冻结
     */
    private Integer status;
    
    /**
     * 乐观锁版本号
     */
    private Integer version;
    
    /**
     * 扩展字段 (JSON)
     */
    private String extra;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
}
