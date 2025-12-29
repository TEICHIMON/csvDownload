import { useState } from 'react';
import ExportButton from './components/ExportButton';
import { 
  exportAllAccountsToCsv, 
  exportByAccountTypeToCsv, 
  exportByCurrencyToCsv,
  exportByStatusToCsv 
} from './api/exportApi';

function App() {
  const [loading, setLoading] = useState({
    all: false,
    type: false,
    currency: false,
    status: false,
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [accountType, setAccountType] = useState('');
  const [currency, setCurrency] = useState('');
  const [status, setStatus] = useState('1');

  // 显示消息
  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  // 导出所有账户
  const handleExportAll = async () => {
    setLoading(prev => ({ ...prev, all: true }));
    try {
      await exportAllAccountsToCsv();
      showMessage('success', '✅ CSV 文件下载成功！');
    } catch (error) {
      showMessage('error', '❌ 下载失败：' + (error.message || '未知错误'));
    } finally {
      setLoading(prev => ({ ...prev, all: false }));
    }
  };

  // 按账户类型导出
  const handleExportByType = async () => {
    if (!accountType.trim()) {
      showMessage('error', '❌ 请输入账户类型');
      return;
    }
    setLoading(prev => ({ ...prev, type: true }));
    try {
      await exportByAccountTypeToCsv(accountType.trim());
      showMessage('success', '✅ CSV 文件下载成功！');
    } catch (error) {
      showMessage('error', '❌ 下载失败：' + (error.message || '未知错误'));
    } finally {
      setLoading(prev => ({ ...prev, type: false }));
    }
  };

  // 按币种导出
  const handleExportByCurrency = async () => {
    if (!currency.trim()) {
      showMessage('error', '❌ 请输入币种');
      return;
    }
    setLoading(prev => ({ ...prev, currency: true }));
    try {
      await exportByCurrencyToCsv(currency.trim().toUpperCase());
      showMessage('success', '✅ CSV 文件下载成功！');
    } catch (error) {
      showMessage('error', '❌ 下载失败：' + (error.message || '未知错误'));
    } finally {
      setLoading(prev => ({ ...prev, currency: false }));
    }
  };

  // 按状态导出
  const handleExportByStatus = async () => {
    setLoading(prev => ({ ...prev, status: true }));
    try {
      await exportByStatusToCsv(parseInt(status));
      showMessage('success', '✅ CSV 文件下载成功！');
    } catch (error) {
      showMessage('error', '❌ 下载失败：' + (error.message || '未知错误'));
    } finally {
      setLoading(prev => ({ ...prev, status: false }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            🏦 账户数据导出工具
          </h1>
          <p className="text-gray-400 text-lg">
            从 t_account 表导出账户数据并下载为 CSV 文件
          </p>
        </div>

        {/* Message Toast */}
        {message.text && (
          <div className={`fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 ${
            message.type === 'success' 
              ? 'bg-green-600 text-white' 
              : 'bg-red-600 text-white'
          }`}>
            {message.text}
          </div>
        )}

        {/* Export Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          
          {/* Card 1: 导出全部账户 */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-700 hover:border-blue-500 transition-all duration-300">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600/20 rounded-full mb-4">
                <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-white mb-3">导出全部账户</h2>
              <p className="text-gray-400 text-sm mb-4">
                导出 t_account 表所有记录
              </p>
              <ExportButton 
                onClick={handleExportAll}
                loading={loading.all}
                variant="primary"
              >
                下载全部
              </ExportButton>
            </div>
          </div>

          {/* Card 2: 按账户类型导出 */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-700 hover:border-green-500 transition-all duration-300">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-green-600/20 rounded-full mb-4">
                <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-white mb-3">按账户类型</h2>
              <p className="text-gray-400 text-sm mb-3">
                如: SAVINGS, CHECKING
              </p>
              <input
                type="text"
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                placeholder="输入账户类型..."
                className="w-full px-3 py-2 mb-3 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
              />
              <ExportButton 
                onClick={handleExportByType}
                loading={loading.type}
                variant="success"
              >
                按类型下载
              </ExportButton>
            </div>
          </div>

          {/* Card 3: 按币种导出 */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-700 hover:border-yellow-500 transition-all duration-300">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-600/20 rounded-full mb-4">
                <svg className="w-7 h-7 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-white mb-3">按币种</h2>
              <p className="text-gray-400 text-sm mb-3">
                如: USD, JPY, CNY
              </p>
              <input
                type="text"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                placeholder="输入币种..."
                className="w-full px-3 py-2 mb-3 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
              />
              <ExportButton 
                onClick={handleExportByCurrency}
                loading={loading.currency}
                variant="primary"
              >
                按币种下载
              </ExportButton>
            </div>
          </div>

          {/* Card 4: 按状态导出 */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-700 hover:border-purple-500 transition-all duration-300">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-purple-600/20 rounded-full mb-4">
                <svg className="w-7 h-7 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-white mb-3">按状态</h2>
              <p className="text-gray-400 text-sm mb-3">
                选择账户状态
              </p>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 mb-3 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500 transition-colors"
              >
                <option value="1">正常 (status=1)</option>
                <option value="0">冻结 (status=0)</option>
              </select>
              <ExportButton 
                onClick={handleExportByStatus}
                loading={loading.status}
                variant="secondary"
              >
                按状态下载
              </ExportButton>
            </div>
          </div>
        </div>

        {/* Table Schema Info */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">📋 t_account 表结构</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-gray-300">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-2 px-3">字段</th>
                    <th className="text-left py-2 px-3">类型</th>
                    <th className="text-left py-2 px-3">说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">id</td><td className="py-2 px-3">BIGINT</td><td className="py-2 px-3">主键</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">account_no</td><td className="py-2 px-3">VARCHAR</td><td className="py-2 px-3">账户号</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">user_id</td><td className="py-2 px-3">BIGINT</td><td className="py-2 px-3">用户ID</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">account_type</td><td className="py-2 px-3">VARCHAR</td><td className="py-2 px-3">账户类型</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">balance</td><td className="py-2 px-3">DECIMAL(20,4)</td><td className="py-2 px-3">余额</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">currency</td><td className="py-2 px-3">VARCHAR</td><td className="py-2 px-3">币种</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">status</td><td className="py-2 px-3">INT</td><td className="py-2 px-3">状态: 1-正常, 0-冻结</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">version</td><td className="py-2 px-3">INT</td><td className="py-2 px-3">乐观锁版本号</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">extra</td><td className="py-2 px-3">JSONB</td><td className="py-2 px-3">扩展字段</td></tr>
                  <tr className="border-b border-gray-700/50"><td className="py-2 px-3">created_at</td><td className="py-2 px-3">TIMESTAMP</td><td className="py-2 px-3">创建时间</td></tr>
                  <tr><td className="py-2 px-3">updated_at</td><td className="py-2 px-3">TIMESTAMP</td><td className="py-2 px-3">更新时间</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Spring Boot + MyBatis 后端 | React + TailwindCSS 前端</p>
        </div>
      </div>
    </div>
  );
}

export default App;
