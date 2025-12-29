package com.example.csvdownload.controller;

import com.example.csvdownload.service.CsvExportService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 账户数据CSV导出控制器
 */
@Slf4j
@RestController
@RequestMapping("/api/export")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*", exposedHeaders = "Content-Disposition")
public class CsvExportController {

    private final CsvExportService csvExportService;

    /**
     * 导出所有账户数据
     * GET /api/export/accounts
     */
    @GetMapping("/accounts")
    public void exportAllAccounts(HttpServletResponse response) {
        log.info("收到导出全部账户数据请求");
        csvExportService.exportAllAccountsToCsv(response);
    }

    /**
     * 按账户类型导出数据
     * GET /api/export/accounts/type/{accountType}
     */
    @GetMapping("/accounts/type/{accountType}")
    public void exportByAccountType(
            @PathVariable String accountType,
            HttpServletResponse response) {
        log.info("收到按账户类型导出请求, accountType: {}", accountType);
        csvExportService.exportByAccountTypeToCsv(accountType, response);
    }

    /**
     * 按币种导出数据
     * GET /api/export/accounts/currency/{currency}
     */
    @GetMapping("/accounts/currency/{currency}")
    public void exportByCurrency(
            @PathVariable String currency,
            HttpServletResponse response) {
        log.info("收到按币种导出请求, currency: {}", currency);
        csvExportService.exportByCurrencyToCsv(currency, response);
    }

    /**
     * 按状态导出数据
     * GET /api/export/accounts/status/{status}
     * status: 1-正常, 0-冻结
     */
    @GetMapping("/accounts/status/{status}")
    public void exportByStatus(
            @PathVariable Integer status,
            HttpServletResponse response) {
        log.info("收到按状态导出请求, status: {}", status);
        csvExportService.exportByStatusToCsv(status, response);
    }

    /**
     * 健康检查接口
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "message", "Account CSV Export Service is running"
        ));
    }

    /**
     * 全局异常处理
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, String>> handleException(Exception e) {
        log.error("导出失败", e);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                        "error", "导出失败",
                        "message", e.getMessage()
                ));
    }
}
