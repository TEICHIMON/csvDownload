import axios from 'axios';

// 创建 axios 实例
const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
});

/**
 * 从 Content-Disposition 头中解析文件名
 */
const getFilenameFromResponse = (response) => {
  const contentDisposition = response.headers['content-disposition'];
  if (contentDisposition) {
    // 匹配 filename="xxx.csv" 或 filename=xxx.csv
    const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
    if (filenameMatch && filenameMatch[1]) {
      return filenameMatch[1].replace(/['"]/g, '');
    }
  }
  // 默认文件名
  return `accounts_${new Date().toISOString().slice(0, 10)}.csv`;
};

/**
 * 触发浏览器下载
 */
const triggerDownload = (blob, filename) => {
  // 创建 Blob URL
  const url = window.URL.createObjectURL(blob);
  
  // 创建隐藏的 <a> 标签
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  
  // 添加到 DOM 并触发点击
  document.body.appendChild(link);
  link.click();
  
  // 清理
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

/**
 * 导出所有账户数据为 CSV
 */
export const exportAllAccountsToCsv = async () => {
  try {
    const response = await api.get('/export/accounts', {
      responseType: 'blob',  // 关键：指定响应类型为 blob
    });
    
    const filename = getFilenameFromResponse(response);
    const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, filename);
    
    return { success: true, message: '下载成功' };
  } catch (error) {
    console.error('下载失败:', error);
    throw error;
  }
};

/**
 * 按账户类型导出 CSV
 */
export const exportByAccountTypeToCsv = async (accountType) => {
  try {
    const response = await api.get(`/export/accounts/type/${accountType}`, {
      responseType: 'blob',
    });
    
    const filename = getFilenameFromResponse(response);
    const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, filename);
    
    return { success: true, message: '下载成功' };
  } catch (error) {
    console.error('下载失败:', error);
    throw error;
  }
};

/**
 * 按币种导出 CSV
 */
export const exportByCurrencyToCsv = async (currency) => {
  try {
    const response = await api.get(`/export/accounts/currency/${currency}`, {
      responseType: 'blob',
    });
    
    const filename = getFilenameFromResponse(response);
    const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, filename);
    
    return { success: true, message: '下载成功' };
  } catch (error) {
    console.error('下载失败:', error);
    throw error;
  }
};

/**
 * 按状态导出 CSV
 * @param {number} status - 1: 正常, 0: 冻结
 */
export const exportByStatusToCsv = async (status) => {
  try {
    const response = await api.get(`/export/accounts/status/${status}`, {
      responseType: 'blob',
    });
    
    const filename = getFilenameFromResponse(response);
    const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, filename);
    
    return { success: true, message: '下载成功' };
  } catch (error) {
    console.error('下载失败:', error);
    throw error;
  }
};

/**
 * 健康检查
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/export/health');
    return response.data;
  } catch (error) {
    console.error('健康检查失败:', error);
    throw error;
  }
};

export default api;
