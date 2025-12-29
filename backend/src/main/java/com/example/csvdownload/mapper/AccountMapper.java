package com.example.csvdownload.mapper;

import com.example.csvdownload.entity.AccountPO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 账户 Mapper
 * 【规范要求】所有 SQL 必须在 XML 文件中定义，禁止使用 @Select 等注解
 */
@Mapper
public interface AccountMapper {

    /**
     * 获取所有账户
     */
    List<AccountPO> selectAll();

    /**
     * 根据 ID 查询
     */
    AccountPO selectById(@Param("id") Long id);

    /**
     * 根据账户号查询
     */
    AccountPO selectByAccountNo(@Param("accountNo") String accountNo);

    /**
     * 根据用户ID查询账户列表
     */
    List<AccountPO> selectByUserId(@Param("userId") Long userId);

    /**
     * 根据账户类型查询
     */
    List<AccountPO> selectByAccountType(@Param("accountType") String accountType);

    /**
     * 根据状态查询
     */
    List<AccountPO> selectByStatus(@Param("status") Integer status);

    /**
     * 根据币种查询
     */
    List<AccountPO> selectByCurrency(@Param("currency") String currency);
}
