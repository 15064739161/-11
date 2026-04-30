/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, Users, Package, ShoppingCart, 
  Settings, Server, Activity, ArrowRight, ArrowLeft,
  Database, Globe, CheckCircle2, XCircle, UserCircle, MapPin, Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- MOCK DATA ---
const MOCK_PRODUCTS = [
  { id: 1, name: '二手苹果笔记本 MacBook Pro', price: 4500, stock: 1, status: '上架中', sellerId: 101 },
  { id: 2, name: '考研高数复习全书', price: 35, stock: 5, status: '上架中', sellerId: 101 },
  { id: 3, name: '九成新山地自行车', price: 300, stock: 1, status: '已售出', sellerId: 102 },
];

const MOCK_ORDERS = [
  { id: 'ORD-2026101', userId: 101, user: '张三', product: '考研高数复习全书', price: 35, status: '已完成' },
  { id: 'ORD-2026102', userId: 102, user: '李四', product: '二手苹果笔记本', price: 4500, status: '交易中' },
];

const MOCK_USERS = [
  { id: 101, username: 'zhangsan', name: '张三', role: '学生', campus: '主校区' },
  { id: 102, username: 'lisi', name: '李四', role: '学生', campus: '北校区' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [gatewayUrl, setGatewayUrl] = useState('http://localhost:8080');
  
  // API Test state
  const [apiStatus, setApiStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [apiResponse, setApiResponse] = useState('');

  // 连通性测试 (Test Gateway Connection)
  const testConnection = async () => {
    setApiStatus('loading');
    try {
      // 这里的路径是我们刚刚在 campus-service 里面写的测试接口！
      const res = await fetch(`${gatewayUrl}/api/campus/hello`);
      const text = await res.text();
      setApiResponse(text);
      setApiStatus('success');
    } catch (err: any) {
      setApiResponse(`连接失败！可能原因：\n1. 网关没启动\n2. 跨域(CORS)未放行\n\n本地错误提示: ${err.message}`);
      setApiStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      
      {/* Sidebar 侧边栏 */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-xl z-20">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <Globe className="w-6 h-6 text-indigo-400 mr-2" />
          <span className="text-white font-bold text-lg tracking-wide">Campus Micro</span>
        </div>
        
        <div className="p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">系统菜单</p>
          <nav className="space-y-1">
            <NavItem 
              icon={<Activity />} label="系统控制台" 
              active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} 
            />
            <NavItem 
              icon={<Package />} label="商品中心 (Product)" 
              active={activeTab === 'product'} onClick={() => setActiveTab('product')} 
            />
            <NavItem 
              icon={<ShoppingCart />} label="订单中心 (Order)" 
              active={activeTab === 'order'} onClick={() => setActiveTab('order')} 
            />
            <NavItem 
              icon={<Users />} label="用户中心 (User)" 
              active={activeTab === 'user'} onClick={() => { setActiveTab('user'); setSelectedUser(null); }} 
            />
            <NavItem 
              icon={<Server />} label="校园服务 (Campus)" 
              active={activeTab === 'campus'} onClick={() => setActiveTab('campus')} 
            />
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-800">
          <NavItem 
            icon={<Settings />} label="网关设置" 
            active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} 
          />
        </div>
      </aside>

      {/* Main Content 主内容区 */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm shrink-0">
          <h1 className="text-xl font-bold text-slate-800">
            {activeTab === 'dashboard' && '微服务控制台 Dashboard'}
            {activeTab === 'product' && '商品微服务 (product-service)'}
            {activeTab === 'order' && '订单微服务 (order-service)'}
            {activeTab === 'user' && '用户微服务 (user-service)'}
            {activeTab === 'campus' && '校园综合微服务 (campus-service)'}
            {activeTab === 'settings' && '全局设置 & API测试'}
          </h1>
          <div className="flex items-center gap-4">
            <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${
                apiStatus === 'success' ? 'bg-emerald-100 text-emerald-700' : 
                apiStatus === 'error' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
              }`}>
              <div className={`w-2 h-2 rounded-full ${apiStatus === 'success' ? 'bg-emerald-500 animate-pulse' : apiStatus === 'error' ? 'bg-rose-500' : 'bg-slate-400'}`}></div>
              网关 {(apiStatus === 'success') ? "已连接" : (apiStatus === 'error') ? "未连接" : "待检测"}
            </div>
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md cursor-pointer hover:bg-indigo-700 transition">
              A
            </div>
          </div>
        </header>

        {/* Content Body 区块 */}
        <div className="flex-1 overflow-auto p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="max-w-6xl mx-auto h-full"
            >
              
              {/* --- DASHBOARD TAB --- */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  {/* Stats Row */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <StatCard title="总微服务数" value="4" icon={<Database className="text-indigo-500" />} />
                    <StatCard title="健康节点 (Nacos)" value="4" icon={<CheckCircle2 className="text-emerald-500" />} color="border-emerald-500" />
                    <StatCard title="今日总请求" value="1,280" icon={<Activity className="text-amber-500" />} />
                    <StatCard title="注册中心" value="在线" subtitle="localhost:8848" icon={<Server className="text-blue-500" />} />
                  </div>
                  
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                       🚀 欢迎来到校园微服务系统 
                    </h2>
                    <p className="text-slate-600 mb-4">
                      左侧的菜单对应了您在 IDEA 中启动的四个后台业务微服务。
                      由于这里是网页端，您的实际请求将统一发往 <strong>网关 (Gateway: {gatewayUrl})</strong>，再由网关路由转发到具体的底层服务。
                    </p>
                    <button 
                      onClick={() => setActiveTab('settings')}
                      className="flex items-center gap-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-4 py-2 rounded-lg font-medium transition"
                    >
                      先去测一下网关能不能通 <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* --- SETTINGS & TEST TAB --- */}
              {activeTab === 'settings' && (
                <div className="max-w-3xl space-y-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Settings className="text-indigo-500 w-5 h-5"/> 网关连通性测试
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">全局后端网关地址 (Gateway URL)</label>
                        <div className="flex gap-3">
                          <input 
                            type="text" 
                            value={gatewayUrl}
                            onChange={(e) => setGatewayUrl(e.target.value)}
                            className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                          />
                          <button 
                            onClick={testConnection}
                            disabled={apiStatus === 'loading'}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition disabled:bg-indigo-400 flex items-center gap-2 min-w-[120px] justify-center shadow-sm"
                          >
                            {apiStatus === 'loading' ? <span className="animate-spin text-xl">◌</span> : '发请求测试'}
                          </button>
                        </div>
                      </div>

                      {/* 测试结果框 */}
                      <div className={`mt-4 p-4 rounded-xl border ${apiStatus === 'success' ? 'bg-emerald-50 border-emerald-200' : apiStatus === 'error' ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="font-semibold mb-2 text-sm text-slate-700 flex items-center gap-2">
                          调用接口: <code className="bg-white px-2 py-0.5 rounded border border-slate-200 text-pink-600">GET /api/campus/hello</code>
                        </div>
                        <div className="text-sm">
                          {apiStatus === 'idle' ? (
                            <span className="text-slate-500">点击上方按钮，测试我们在 campus-service 写好的 Controller...</span>
                          ) : (
                            <pre className={`whitespace-pre-wrap font-mono text-xs p-3 rounded-lg bg-white border ${apiStatus==='success'?'text-emerald-700 border-emerald-100':'text-rose-700 border-rose-100'}`}>
                              {apiResponse}
                            </pre>
                          )}
                        </div>
                        {apiStatus === 'error' && (
                          <div className="mt-3 text-xs text-rose-600 font-medium">
                            *提示：如果你的微服务已全部启动完毕，但这里仍报错。那是因为前端网页跨域(CORS)了。去你的网关 GatewayApplication.java 配置跨域即可。
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* --- PRODUCT TAB --- */}
              {activeTab === 'product' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                    <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800">
                      <Package className="text-indigo-500 w-5 h-5"/> 商品管理列表 
                    </h2>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm">
                      + 新增商品
                    </button>
                  </div>
                  <DataTable 
                    headers={['ID', '商品名称', '价格', '库存', '状态']}
                    data={MOCK_PRODUCTS.map(p => [p.id, p.name, `￥${p.price}`, p.stock, 
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.status === '上架中' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{p.status}</span>
                    ])}
                  />
                  <div className="text-center p-4 text-xs text-slate-400 bg-slate-50 border-t border-slate-100">
                    由于未连接真实后端，以上为前端模拟数据。实际应该请求 [{gatewayUrl}/api/product/list]
                  </div>
                </div>
              )}

              {/* --- ORDER TAB --- */}
              {activeTab === 'order' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-200 bg-slate-50">
                    <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800">
                      <ShoppingCart className="text-indigo-500 w-5 h-5"/> 订单流水
                    </h2>
                  </div>
                  <DataTable 
                    headers={['订单编号', '买家', '商品', '金额', '订单状态']}
                    data={MOCK_ORDERS.map(o => [o.id, o.user, o.product, `￥${o.price}`,
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${o.status === '已完成' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>{o.status}</span>
                    ])}
                  />
                  <div className="text-center p-4 text-xs text-slate-400 bg-slate-50 border-t border-slate-100">
                    实际应该请求 [{gatewayUrl}/api/order/list]
                  </div>
                </div>
              )}

               {/* --- USER TAB --- */}
               {activeTab === 'user' && !selectedUser && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-200 bg-slate-50">
                    <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800">
                      <Users className="text-indigo-500 w-5 h-5"/> 用户数据库
                    </h2>
                  </div>
                  <DataTable 
                    headers={['用户ID', '账号', '姓名', '角色', '校区', '操作']}
                    data={MOCK_USERS.map(u => [
                      u.id, 
                      u.username, 
                      u.name, 
                      u.role, 
                      u.campus,
                      <button onClick={() => setSelectedUser(u)} className="text-indigo-600 hover:text-indigo-800 font-medium px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition text-xs shadow-sm">查看主页</button>
                    ])}
                  />
                  <div className="text-center p-4 text-xs text-slate-400 bg-slate-50 border-t border-slate-100">
                    实际应该请求 [{gatewayUrl}/api/user/list]
                  </div>
                </div>
              )}

              {/* --- USER PROFILE TAB --- */}
              {activeTab === 'user' && selectedUser && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden p-8 space-y-6">
                  <button onClick={() => setSelectedUser(null)} className="flex items-center text-slate-500 hover:text-indigo-600 transition text-sm font-medium w-max px-2 py-1 -ml-2 rounded-lg hover:bg-slate-50">
                    <ArrowLeft className="w-4 h-4 mr-1" /> 返回用户列表
                  </button>

                  <div className="flex items-start gap-5 p-6 bg-slate-50/50 rounded-2xl border border-slate-100 shadow-sm">
                    <UserCircle className="w-16 h-16 text-indigo-400 shrink-0" />
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-slate-800">{selectedUser.name} <span className="text-sm font-normal text-slate-500 ml-2">@{selectedUser.username}</span></h2>
                      <div className="flex items-center gap-6 mt-3 text-sm text-slate-600">
                        <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-sm">
                          <Tag className="w-3.5 h-3.5 text-slate-400" /> {selectedUser.role}
                        </span>
                        <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-sm">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" /> {selectedUser.campus}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Published Products */}
                    <div className="space-y-4">
                      <h3 className="font-bold flex items-center gap-2 text-slate-800 text-lg border-b border-slate-100 pb-3">
                        <Package className="w-5 h-5 text-indigo-500" /> 发布的商品
                      </h3>
                      <div className="space-y-3">
                        {MOCK_PRODUCTS.filter(p => p.sellerId === selectedUser.id).map((p: any) => (
                           <div key={p.id} className="p-4 border border-slate-100 rounded-xl hover:shadow-md transition-shadow bg-white flex justify-between items-center group">
                             <div>
                               <div className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{p.name}</div>
                               <div className="text-indigo-600 font-bold text-sm mt-1">￥{p.price} <span className="text-xs font-normal text-slate-400 ml-2">库存: {p.stock}</span></div>
                             </div>
                             <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${p.status === '上架中' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{p.status}</span>
                           </div>
                        ))}
                        {MOCK_PRODUCTS.filter(p => p.sellerId === selectedUser.id).length === 0 && (
                          <div className="text-sm text-slate-500 text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">暂无发布的商品</div>
                        )}
                      </div>
                    </div>

                    {/* Transaction Records */}
                    <div className="space-y-4">
                      <h3 className="font-bold flex items-center gap-2 text-slate-800 text-lg border-b border-slate-100 pb-3">
                        <ShoppingCart className="w-5 h-5 text-indigo-500" /> 交易记录
                      </h3>
                      <div className="space-y-3">
                        {MOCK_ORDERS.filter(o => o.userId === selectedUser.id).map((o: any) => (
                           <div key={o.id} className="p-4 border border-slate-100 rounded-xl hover:shadow-md transition-shadow bg-white flex justify-between items-center group">
                             <div>
                               <div className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{o.product}</div>
                               <div className="text-slate-500 text-xs mt-1 font-mono">订单号: {o.id}</div>
                             </div>
                             <div className="text-right">
                               <div className="font-bold text-slate-800 text-sm mb-1">￥{o.price}</div>
                               <span className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${o.status === '已完成' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>{o.status}</span>
                             </div>
                           </div>
                        ))}
                        {MOCK_ORDERS.filter(o => o.userId === selectedUser.id).length === 0 && (
                          <div className="text-sm text-slate-500 text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">暂无交易记录</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// --- Helper Components ---

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-indigo-600 text-white font-medium shadow-md' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      }`}
    >
      <div className={`${active ? 'text-white' : 'text-slate-400'}`}>
        {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
      </div>
      <span className="text-sm">{label}</span>
    </button>
  );
}

function StatCard({ title, value, icon, subtitle, color="border-transparent" }: any) {
  return (
    <div className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-200 ${color} border-l-4 flex items-center justify-between`}>
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>
      <div className="p-3 bg-slate-50 rounded-xl">
        {icon}
      </div>
    </div>
  );
}

function DataTable({ headers, data }: { headers: string[], data: any[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white border-b border-slate-200 text-sm font-semibold text-slate-600">
            {headers.map((h, i) => (
              <th key={i} className="py-4 px-6 uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-slate-50 transition">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="py-4 px-6 text-sm text-slate-700 whitespace-nowrap">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="text-center py-12 text-slate-500">暂无数据</div>
      )}
    </div>
  );
}

