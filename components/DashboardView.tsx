import React from 'react';
import { 
  School, 
  Flag, 
  BookOpen,
  Users,
  HeartHandshake,
  GraduationCap
} from 'lucide-react';
import { AppData, UserRole } from '../types';
import { Card } from './Card';

export const DashboardView: React.FC<{ data: AppData, userRole: UserRole }> = ({ data, userRole }) => {
  const fundBalance = data.finance.reduce((acc, curr) => curr.type === 'IN' ? acc + curr.amount : acc - curr.amount, 0);
  
  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Greeting - Gradient Card */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 rounded-2xl p-8 text-white shadow-xl shadow-blue-200/50 relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-cyan-300 opacity-20 rounded-full blur-2xl"></div>
        
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between relative z-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-3 backdrop-blur-md border border-white/30 shadow-sm text-blue-50">
               <School size={14} /> Năm học: {data.generalInfo.year}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight text-white">{data.generalInfo.schoolName}</h2>
            <p className="text-blue-100 font-medium text-lg opacity-90">{data.generalInfo.teamName}</p>
            <div className="mt-4 h-1 w-20 bg-white/40 rounded-full"></div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 min-w-[200px]">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-100 mb-1">Quỹ Đội hiện tại</p>
            <p className="text-3xl font-extrabold text-cyan-300 drop-shadow-sm">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(fundBalance)}
            </p>
          </div>
        </div>
      </div>

      {/* 5 Teachings - Cards */}
      <div>
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 pl-1">5 Điều Bác Hồ Dạy</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            "Yêu tổ quốc, yêu đồng bào",
            "Học tập tốt, lao động tốt",
            "Đoàn kết tốt, kỷ luật tốt",
            "Giữ gìn vệ sinh thật tốt",
            "Khiêm tốn, thật thà, dũng cảm"
          ].map((item, i) => (
            <div key={i} className="group bg-white p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-3 shadow-inner ${
                i === 0 ? 'bg-blue-100 text-blue-600' :
                i === 1 ? 'bg-cyan-100 text-cyan-600' :
                i === 2 ? 'bg-teal-100 text-teal-600' :
                i === 3 ? 'bg-indigo-100 text-indigo-600' :
                'bg-violet-100 text-violet-600'
              }`}>
                {i + 1}
              </div>
              <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Summary - Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Col 1: Organization Stats */}
        <Card className="lg:col-span-2 border-none shadow-lg shadow-slate-100">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Users className="text-blue-500" /> Số liệu tổ chức
              </h3>
              <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded">Cập nhật hôm nay</span>
           </div>
           
           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Stat Item */}
              <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 hover:bg-blue-50 transition-colors">
                 <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Tổng số HS</p>
                 </div>
                 <p className="text-2xl font-bold text-blue-900">{data.stats.totalStudents}</p>
                 <p className="text-xs font-medium text-blue-400 mt-1">Nữ: {data.stats.totalStudentsFemale}</p>
              </div>

              <div className="bg-cyan-50/50 p-4 rounded-xl border border-cyan-100 hover:bg-cyan-50 transition-colors">
                 <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Đội viên</p>
                 </div>
                 <p className="text-2xl font-bold text-cyan-900">{data.stats.totalMembers}</p>
                 <p className="text-xs font-medium text-cyan-500 mt-1">Nữ: {data.stats.totalMembersFemale}</p>
              </div>

              <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100 hover:bg-teal-50 transition-colors">
                 <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-teal-500"></div>
                    <p className="text-xs text-slate-500 font-bold uppercase">HS Nghèo</p>
                 </div>
                 <p className="text-2xl font-bold text-teal-900">{data.stats.poorStudents}</p>
                 <p className="text-xs font-medium text-teal-500 mt-1">Hỗ trợ: {Math.round(data.stats.poorStudents * 0.8)}</p>
              </div>

              <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 hover:bg-indigo-50 transition-colors">
                 <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Chính sách</p>
                 </div>
                 <p className="text-2xl font-bold text-indigo-900">{data.stats.policyStudents}</p>
                 <p className="text-xs font-medium text-indigo-400 mt-1">Quan tâm: 100%</p>
              </div>
           </div>
        </Card>
        
        {/* Col 2: Activity Widgets */}
        <div className="space-y-6">
          {/* Small Movement Card */}
          <div className="bg-white p-6 rounded-2xl shadow-lg shadow-green-100 border-l-4 border-green-500 flex items-center justify-between relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-4 -mt-4 z-0 group-hover:scale-110 transition-transform"></div>
            <div className="relative z-10">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Kế hoạch nhỏ</p>
              <p className="text-4xl font-black text-slate-800">{data.movements.filter(m => m.type === 'KE_HOACH_NHO').length}</p>
              <p className="text-xs font-medium text-green-600 bg-green-100 inline-block px-2 py-0.5 rounded mt-2">Đang triển khai</p>
            </div>
            <div className="bg-gradient-to-br from-green-400 to-emerald-600 p-3 rounded-xl text-white shadow-lg shadow-green-200 relative z-10">
              <BookOpen size={24} />
            </div>
          </div>

          {/* Small Activity Card */}
          <div className="bg-white p-6 rounded-2xl shadow-lg shadow-blue-100 border-l-4 border-blue-500 flex items-center justify-between relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 z-0 group-hover:scale-110 transition-transform"></div>
            <div className="relative z-10">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Hoạt động</p>
              <p className="text-4xl font-black text-slate-800">{data.activities.length}</p>
               <p className="text-xs font-medium text-blue-600 bg-blue-100 inline-block px-2 py-0.5 rounded mt-2">Đã tổ chức</p>
            </div>
            <div className="bg-gradient-to-br from-blue-400 to-indigo-600 p-3 rounded-xl text-white shadow-lg shadow-blue-200 relative z-10">
              <Flag size={24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};