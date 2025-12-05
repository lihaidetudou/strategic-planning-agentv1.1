
import React, { useState } from 'react';
import { LayoutGrid, Target, Users, ArrowRight, Smartphone, Lock } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loginMethod, setLoginMethod] = useState<'phone' | 'password'>('phone');

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-5xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* Left Side: Brand & Modules */}
        <div className="w-full md:w-1/2 bg-blue-600 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white text-blue-600 rounded-lg flex items-center justify-center font-bold">KO</div>
              <span className="text-xl font-display font-bold">战略智能体</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight">
              让战略规划<br/>像聊天一样简单
            </h1>
            <p className="text-blue-100 text-lg opacity-90">
              基于 KO GPT 方法论，从商业模式到组织落地，全链路智能辅助。
            </p>
          </div>

          {/* Module Showcase (Ordered as requested) */}
          <div className="relative z-10 space-y-4 mt-10">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex items-center gap-4 transform translate-x-4 transition-transform hover:translate-x-6 cursor-default">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <LayoutGrid size={20} />
              </div>
              <div>
                <h3 className="font-bold">1. 商业模式梳理</h3>
                <p className="text-xs text-blue-100">画布构建与价值验证</p>
              </div>
            </div>

            <div className="bg-white text-blue-900 p-4 rounded-xl shadow-lg transform scale-105 z-20 flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                <Target size={20} />
              </div>
              <div>
                <h3 className="font-bold">2. 战略规划 (本模块)</h3>
                <p className="text-xs text-blue-600/80">内外部洞察与路径选择</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex items-center gap-4 transform translate-x-4 transition-transform hover:translate-x-6 cursor-default">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Users size={20} />
              </div>
              <div>
                <h3 className="font-bold">3. 组织与运营</h3>
                <p className="text-xs text-blue-100">人才盘点与执行落地</p>
              </div>
            </div>
          </div>

          {/* Background Decorative Circles */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-400 rounded-full blur-3xl opacity-50"></div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-sm mx-auto w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">欢迎回来</h2>
            
            {/* Login Tabs */}
            <div className="flex p-1 bg-gray-100 rounded-lg mb-8">
              <button 
                onClick={() => setLoginMethod('phone')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${loginMethod === 'phone' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                手机号登录
              </button>
              <button 
                onClick={() => setLoginMethod('password')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${loginMethod === 'password' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                密码登录
              </button>
            </div>

            <div className="space-y-4">
              {loginMethod === 'phone' ? (
                <>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase mb-1">手机号码</label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input 
                        type="tel" 
                        placeholder="请输入手机号" 
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="验证码" 
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                      />
                    </div>
                    <button className="px-4 py-2 bg-gray-100 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-200 transition-colors">
                      获取验证码
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                     <label className="block text-xs font-medium text-gray-500 uppercase mb-1">账号/邮箱</label>
                     <input 
                        type="text" 
                        placeholder="请输入账号" 
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                      />
                  </div>
                   <div>
                     <label className="block text-xs font-medium text-gray-500 uppercase mb-1">密码</label>
                     <input 
                        type="password" 
                        placeholder="请输入密码" 
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                      />
                  </div>
                </>
              )}

              <button 
                onClick={onLogin}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all flex items-center justify-center gap-2 group mt-4"
              >
                立即进入
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-center text-xs text-gray-400 mt-4">
                点击登录即代表同意 <a href="#" className="underline hover:text-blue-600">服务条款</a> 和 <a href="#" className="underline hover:text-blue-600">隐私协议</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
