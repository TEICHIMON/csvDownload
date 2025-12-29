package com.example.csvdownload.service;

import com.example.csvdownload.entity.AccountPO;
import com.example.csvdownload.mapper.AccountMapper;
import com.opencsv.CSVWriter;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

/**
 * 账户数据CSV导出服务实现
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class CsvExportServiceImpl implements CsvExportService {

    private final AccountMapper accountMapper;
    
    private static final DateTimeFormatter DATE_FORMATTER = 
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    /**
     * CSV 表头
     */
    private static final String[] CSV_HEADER = {
            "ID", "Account No", "User ID", "Account Type", "Balance", 
            "Currency", "Status", "Version", "Extra", "Created At", "Updated At"
    };

    @Override
    public void exportAllAccountsToCsv(HttpServletResponse response) {
        log.info("开始导出所有账户数据到CSV");
        
        try {
            List<AccountPO> accounts = accountMapper.selectAll();
            writeCsvToResponse(accounts, "accounts_all_" + generateTimestamp() + ".csv", response);
            log.info("CSV导出完成，共导出 {} 条记录", accounts.size());
        } catch (IOException e) {
            log.error("CSV导出失败", e);
            throw new RuntimeException("CSV导出失败: " + e.getMessage(), e);
        }
    }

    @Override
    public void exportByAccountTypeToCsv(String accountType, HttpServletResponse response) {
        log.info("开始按账户类型导出数据到CSV, accountType: {}", accountType);
        
        try {
            List<AccountPO> accounts = accountMapper.selectByAccountType(accountType);
            String filename = "accounts_type_" + accountType + "_" + generateTimestamp() + ".csv";
            writeCsvToResponse(accounts, filename, response);
            log.info("CSV导出完成，共导出 {} 条记录", accounts.size());
        } catch (IOException e) {
            log.error("CSV导出失败", e);
            throw new RuntimeException("CSV导出失败: " + e.getMessage(), e);
        }
    }

    @Override
    public void exportByCurrencyToCsv(String currency, HttpServletResponse response) {
        log.info("开始按币种导出数据到CSV, currency: {}", currency);
        
        try {
            List<AccountPO> accounts = accountMapper.selectByCurrency(currency);
            String filename = "accounts_currency_" + currency + "_" + generateTimestamp() + ".csv";
            writeCsvToResponse(accounts, filename, response);
            log.info("CSV导出完成，共导出 {} 条记录", accounts.size());
        } catch (IOException e) {
            log.error("CSV导出失败", e);
            throw new RuntimeException("CSV导出失败: " + e.getMessage(), e);
        }
    }

    @Override
    public void exportByStatusToCsv(Integer status, HttpServletResponse response) {
        log.info("开始按状态导出数据到CSV, status: {}", status);
        
        try {
            List<AccountPO> accounts = accountMapper.selectByStatus(status);
            String statusName = status == 1 ? "active" : "frozen";
            String filename = "accounts_status_" + statusName + "_" + generateTimestamp() + ".csv";
            writeCsvToResponse(accounts, filename, response);
            log.info("CSV导出完成，共导出 {} 条记录", accounts.size());
        } catch (IOException e) {
            log.error("CSV导出失败", e);
            throw new RuntimeException("CSV导出失败: " + e.getMessage(), e);
        }
    }

    /**
     * 将账户数据写入 CSV 响应流
     */
    private void writeCsvToResponse(List<AccountPO> accounts, String filename, 
                                     HttpServletResponse response) throws IOException {
        // 设置响应头
        setupCsvResponse(response, filename);
        
        try (OutputStreamWriter osw = new OutputStreamWriter(
                response.getOutputStream(), StandardCharsets.UTF_8);
             CSVWriter csvWriter = new CSVWriter(osw)) {
            
            // 写入BOM（用于Excel正确识别UTF-8）
            response.getOutputStream().write(0xEF);
            response.getOutputStream().write(0xBB);
            response.getOutputStream().write(0xBF);
            
            // 写入表头
            csvWriter.writeNext(CSV_HEADER);
            
            // 写入数据行
            for (AccountPO account : accounts) {
                String[] row = convertToRow(account);
                csvWriter.writeNext(row);
            }
            
            csvWriter.flush();
        }
    }

    /**
     * 将账户实体转换为 CSV 行
     */
    private String[] convertToRow(AccountPO account) {
        return new String[] {
                String.valueOf(account.getId()),
                account.getAccountNo(),
                String.valueOf(account.getUserId()),
                account.getAccountType(),
                account.getBalance() != null ? account.getBalance().toPlainString() : "",
                account.getCurrency(),
                account.getStatus() != null ? (account.getStatus() == 1 ? "正常" : "冻结") : "",
                String.valueOf(account.getVersion()),
                account.getExtra(),
                formatDateTime(account.getCreatedAt()),
                formatDateTime(account.getUpdatedAt())
        };
    }

    /**
     * 设置CSV下载响应头
     */
    private void setupCsvResponse(HttpServletResponse response, String filename) {
        response.setContentType("text/csv; charset=UTF-8");
        response.setCharacterEncoding("UTF-8");
        response.setHeader("Content-Disposition", 
                "attachment; filename=\"" + filename + "\"");
        response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
        response.setHeader("Pragma", "no-cache");
        response.setHeader("Expires", "0");
        // 允许前端访问Content-Disposition头
        response.setHeader("Access-Control-Expose-Headers", "Content-Disposition");
    }

    /**
     * 生成时间戳
     */
    private String generateTimestamp() {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
    }

    /**
     * 格式化日期时间
     */
    private String formatDateTime(LocalDateTime dateTime) {
        return dateTime == null ? "" : dateTime.format(DATE_FORMATTER);
    }
}
