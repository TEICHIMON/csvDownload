# Account CSV Export Project

一个完整的前后端分离项目，从 `t_account` 表导出账户数据并下载为 CSV 文件。

## 技术栈

### 后端
- Spring Boot 3.2
- MyBatis
- PostgreSQL
- OpenCSV

### 前端
- React 18
- TailwindCSS
- Axios
- Vite

## 项目结构

```
csv-download-project/
├── backend/                          # 后端项目
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/csvdownload/
│       │   ├── CsvDownloadApplication.java    # 启动类
│       │   ├── config/
│       │   │   ├── CorsConfig.java            # CORS 配置
│       │   │   └── DataSourceConfig.java      # 数据源配置
│       │   ├── controller/
│       │   │   └── CsvExportController.java   # REST 控制器
│       │   ├── service/
│       │   │   ├── CsvExportService.java      # 服务接口
│       │   │   └── CsvExportServiceImpl.java  # 服务实现
│       │   ├── mapper/
│       │   │   └── AccountMapper.java         # MyBatis Mapper
│       │   └── entity/
│       │       └── AccountPO.java             # 账户实体类
│       └── resources/
│           ├── application.yml                 # 应用配置
│           └── mapper/
│               └── AccountMapper.xml           # MyBatis XML
│
└── frontend/                         # 前端项目
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx                    # 主组件
        ├── index.css                  # 全局样式
        ├── api/
        │   └── exportApi.js           # API 调用（Blob 下载）
        └── components/
            └── ExportButton.jsx       # 导出按钮组件
```

## 数据库表结构

```sql
CREATE TABLE t_account (
    id              BIGINT PRIMARY KEY,
    account_no      VARCHAR(64) NOT NULL,
    user_id         BIGINT NOT NULL,
    account_type    VARCHAR(32) NOT NULL,
    balance         DECIMAL(20, 4) NOT NULL DEFAULT 0,
    currency        VARCHAR(8) NOT NULL DEFAULT 'JPY',
    status          INT NOT NULL DEFAULT 1,  -- 1: 正常, 0: 冻结
    version         INT NOT NULL DEFAULT 0,  -- 乐观锁
    extra           JSONB,
    created_at      TIMESTAMP NOT NULL,
    updated_at      TIMESTAMP NOT NULL
);
```

## 快速开始

### 1. 配置数据库

通过环境变量配置：

```bash
export DB_HOST=localhost
export DB_PORT=5432
export DB_NAME=financial_db
export DB_USER=postgres
export DB_PASSWORD=postgres
```

### 2. 启动后端

```bash
cd backend
mvn spring-boot:run
```

后端将在 http://localhost:8080 启动。

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端将在 http://localhost:5173 启动。

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/export/accounts` | 导出所有账户 |
| GET | `/api/export/accounts/type/{accountType}` | 按账户类型导出 |
| GET | `/api/export/accounts/currency/{currency}` | 按币种导出 |
| GET | `/api/export/accounts/status/{status}` | 按状态导出 (1-正常, 0-冻结) |
| GET | `/api/export/health` | 健康检查 |

## 核心实现

### 后端 - OutputStream 流式传输

```java
// 设置响应头
response.setContentType("text/csv; charset=UTF-8");
response.setHeader("Content-Disposition", "attachment; filename=\"accounts.csv\"");

// 使用 OutputStreamWriter 直接写入响应流
try (OutputStreamWriter osw = new OutputStreamWriter(
        response.getOutputStream(), StandardCharsets.UTF_8);
     CSVWriter csvWriter = new CSVWriter(osw)) {
    
    // 写入 BOM（Excel 兼容）
    response.getOutputStream().write(new byte[]{(byte)0xEF, (byte)0xBB, (byte)0xBF});
    
    csvWriter.writeNext(CSV_HEADER);
    for (AccountPO account : accounts) {
        csvWriter.writeNext(convertToRow(account));
    }
}
```

### 前端 - Blob 下载

```javascript
// 请求时指定 responseType: 'blob'
const response = await axios.get('/api/export/accounts', {
  responseType: 'blob',
});

// 创建 Blob 并触发下载
const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8' });
const url = window.URL.createObjectURL(blob);

const link = document.createElement('a');
link.href = url;
link.download = filename;
link.click();

window.URL.revokeObjectURL(url);
```

## 功能特点

1. **多数据源配置** - 使用 `@ConfigurationProperties` 配置 HikariCP
2. **流式传输** - 使用 OutputStream 直接写入响应，支持大文件导出
3. **UTF-8 BOM** - 添加 BOM 标记，确保 Excel 正确识别中文
4. **多维度导出** - 支持按账户类型、币种、状态筛选导出
5. **MyBatis XML** - 所有 SQL 在 XML 中定义，符合规范要求
6. **乐观锁支持** - 实体类包含 version 字段
