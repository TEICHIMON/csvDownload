package com.example.csvdownload.service;

import jakarta.servlet.http.HttpServletResponse;

/**
 * 账户数据CSV导出服务
 */
public interface CsvExportService {

    /**
     * 导出所有账户数据为CSV
     */
    void exportAllAccountsToCsv(HttpServletResponse response);

    /**
     * 按账户类型导出CSV
     */
    void exportByAccountTypeToCsv(String accountType, HttpServletResponse response);

    /**
     * 按币种导出CSV
     */
    void exportByCurrencyToCsv(String currency, HttpServletResponse response);

    /**
     * 按状态导出CSV (1-正常, 0-冻结)
     */
    void exportByStatusToCsv(Integer status, HttpServletResponse response);
}
