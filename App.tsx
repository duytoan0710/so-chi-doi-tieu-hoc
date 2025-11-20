
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Settings, 
  Menu, 
  X,
  Flag, 
  School,
  Map,
  ArrowRight,
  CheckCircle2,
  PiggyBank,
  Trophy,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Loader2,
  Lock,
  Shield,
  Sparkles,
  Search,
  Leaf,
  Target,
  Heart,
  Filter,
  Plus,
  PlusCircle,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  PieChart as PieChartIcon,
  FileText,
  Info
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

import { AppData, Role, ActivityType, Member, PlanItem, Activity, GeneralInfo, UserRole, SpecializedTeam, MovementRecord, FinanceRecord, OrganizationalStats } from './types';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { DashboardView } from './components/DashboardView';
import { PlansView } from './components/PlansView';
import { ActivitiesView } from './components/ActivitiesView';
import { DocumentsView } from './components/DocumentsView';

// --- INITIAL MOCK DATA ---
const INITIAL_DATA: AppData = {
  generalInfo: {
    district: "Quận 1",
    schoolName: "Tiểu học Kim Đồng",
    teamName: "Liên đội Kim Đồng",
    year: "2025-2026",
    biography: "Kim Đồng (1929–1943) là bí danh của Nông Văn Dền, một người dân tộc Nùng, là người đội trưởng đầu tiên của tổ chức Đội Thiếu niên Tiền phong Hồ Chí Minh...",
    theme: "Thiếu nhi Việt Nam - Vâng lời Bác dạy - Tự hào truyền thống - Tiếp bước cha anh",
    focus: "Giáo dục truyền thống, đạo đức, lối sống cho thiếu nhi."
  },
  stats: {
    totalStudents: 500,
    totalStudentsFemale: 260,
    totalMembers: 350,
    totalMembersFemale: 180,
    totalClasses: 15,
    poorStudents: 12,
    policyStudents: 5,
    ethnicStudents: 2
  },
  members: [
    { id: '1', name: "Nguyễn Văn An", class: "5A", role: Role.COMMANDER, specializedTeam: SpecializedTeam.NONE, notes: "Liên đội trưởng" },
    { id: '2', name: "Trần Thị Bích", class: "5B", role: Role.COMMANDER, specializedTeam: SpecializedTeam.RED_STAR, notes: "Liên đội phó" },
    { id: '3', name: "Lê Hoàng Nam", class: "4A", role: Role.STAR_LEADER, specializedTeam: SpecializedTeam.SKILLS },
    { id: '4', name: "Phạm Thu Hà", class: "5A", role: Role.MEMBER, specializedTeam: SpecializedTeam.PROPAGANDA },
    { id: '5', name: "Hoàng Đức", class: "5A", role: Role.MEMBER, specializedTeam: SpecializedTeam.RED_CROSS },
    { id: '6', name: "Lê Mai", class: "5A", role: Role.STAR_LEADER, specializedTeam: SpecializedTeam.CEREMONY },
  ],
  plans: [
    { id: '1', month: 9, week: 1, content: "Tổ chức Đại hội Chi đội, Liên đội", implementation: "GVCN và TPT phối hợp", status: 'completed', attachments: ['ke_hoach_dai_hoi.pdf'] },
    { id: '2', month: 10, week: 2, content: "Hội diễn văn nghệ chào mừng 20/11", implementation: "BCH Liên đội lên kế hoạch", status: 'in-progress' },
  ],
  activities: [
    { 
      id: '1', 
      title: "Lễ Khai Giảng Năm Học Mới", 
      date: "2025-09-05", 
      type: ActivityType.CEREMONY, 
      description: "Tổ chức lễ khai giảng trang trọng, đón học sinh lớp 1. Phát động chủ đề năm học mới và các phong trào thi đua.", 
      attendeesCount: 500, 
      uncleHoTeachingsApplied: ["Yêu tổ quốc, yêu đồng bào", "Học tập tốt, lao động tốt"] 
    },
    { 
      id: '2', 
      title: "Hội thu Kế hoạch nhỏ đợt 1", 
      date: "2025-10-15", 
      type: ActivityType.MOVEMENT, 
      description: "Thu gom giấy vụn gây quỹ Đội. Các chi đội tham gia tích cực, tổng thu được 500kg giấy.", 
      attendeesCount: 450, 
      uncleHoTeachingsApplied: ["Đoàn kết tốt, kỷ luật tốt", "Giữ gìn vệ sinh thật tốt"] 
    },
  ],
  movements: [
    { id: '1', name: "Nuôi heo đất", type: 'BAN_NGHEO', class: "5A", value: "500.000đ", date: "2025-10-20" },
    { id: '2', name: "Thu gom giấy vụn", type: 'KE_HOACH_NHO', class: "4B", value: "20kg", date: "2025-11-15" },
    { id: '3', name: "Thu gom giấy vụn", type: 'KE_HOACH_NHO', class: "5A", value: "35kg", date: "2025-11-15" },
    { id: '4', name: "Nuôi heo đất", type: 'BAN_NGHEO', class: "4A", value: "200.000đ", date: "2025-10-21" }
  ],
  finance: [
    { id: '1', date: "2025-09-10", content: "Thu quỹ đội đầu năm", amount: 5000000, type: 'IN' },
    { id: '2', date: "2025-09-15", content: "Mua trống đội mới", amount: 1500000, type: 'OUT' }
  ],
  minutes: []
};

// Available School Years
const AVAILABLE_YEARS = [
  "2023-2024",
  "2024-2025",
  "2025-2026",
  "2026-2027"
];

// Mock Data for Personnel Input
const MOCK_STUDENTS_DB = [
  "Nguyễn Văn An", "Trần Thị Bích", "Lê Hoàng Nam", "Phạm Thu Hà", 
  "Hoàng Đức", "Lê Mai", "Nguyễn Quốc Bảo", "Trần Bảo Ngọc", 
  "Vũ Minh Hiếu", "Đặng Thùy Trâm", "Phạm Nhật Vượng", "Trịnh Công Sơn",
  "Bùi Xuân Phái", "Tô Hoài", "Xuân Diệu", "Huy Cận", "Lý Tự Trọng",
  "Võ Thị Sáu", "Kim Đồng", "Lê Văn Tám"
];

const AVAILABLE_CLASSES = [
  "3A", "3B", "3C", 
  "4A", "4B", "4C", 
  "5A", "5B", "5C"
];

// --- SUB-COMPONENTS ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-r-full transition-all duration-200 mb-1 relative group overflow-hidden ${
      active 
        ? 'bg-gradient-to-r from-blue-50 to-white text-blue-700 font-bold shadow-sm translate-x-1' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:translate-x-1'
    }`}
  >
    {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r-full"></div>}
    <Icon size={20} className={`relative z-10 flex-shrink-0 transition-colors ${active ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"}`} />
    <span className="text-sm relative z-10 whitespace-nowrap">{label}</span>
  </button>
);

// --- PROCESS FLOW MODAL ---
const ProcessModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void;
  onNavigate: (view: 'dashboard' | 'info' | 'personnel' | 'plans' | 'activities' | 'movements' | 'finance' | 'documents') => void;
}> = ({ isOpen, onClose, onNavigate }) => {
  if (!isOpen) return null;

  const steps = [
    {
      id: 1,
      title: "Khởi tạo & Thiết lập",
      roles: [{ role: 'Tổng phụ trách', color: 'bg-purple-100 text-purple-700' }],
      description: "Khai báo thông tin năm học, thống kê số liệu tổ chức đầu năm và tiểu sử truyền thống.",
      targetView: 'info',
      buttonText: "Đến trang Thông tin",
      iconColor: "bg-purple-50 border-purple-100 text-purple-600",
      actionClass: "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-200"
    },
    {
      id: 2,
      title: "Lập Kế hoạch",
      roles: [{ role: 'Tổng phụ trách', color: 'bg-blue-100 text-blue-700' }],
      description: "Xây dựng kế hoạch tuần/tháng. Xác định chủ đề, chủ điểm và trọng tâm công tác.",
      targetView: 'plans',
      buttonText: "Đến trang Kế hoạch",
      iconColor: "bg-blue-50 border-blue-100 text-blue-600",
      actionClass: "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200"
    },
    {
      id: 3,
      title: "Kiện toàn nhân sự",
      roles: [{ role: 'Tổng phụ trách', color: 'bg-orange-100 text-orange-700' }],
      description: "Tổ chức Đại hội, lập danh sách BCH Liên đội, Đội Sao đỏ, Đội Nghi thức và các đội chuyên trách khác.",
      targetView: 'personnel',
      buttonText: "Đến trang Nhân sự",
      iconColor: "bg-orange-50 border-orange-100 text-orange-600",
      actionClass: "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-200"
    },
    {
      id: 4,
      title: "Văn bản & Biểu mẫu",
      roles: [{ role: 'Thư ký', color: 'bg-teal-100 text-teal-700' }],
      description: "Thiết lập hệ thống sổ sách: Biên bản Đại hội, Chương trình công tác và Đăng ký thi đua.",
      targetView: 'documents',
      buttonText: "Soạn thảo văn bản",
      iconColor: "bg-teal-50 border-teal-100 text-teal-600",
      actionClass: "bg-teal-600 hover:bg-teal-700 text-white shadow-teal-200"
    },
    {
      id: 5,
      title: "Hoạt động & Phong trào",
      roles: [{ role: 'Tổng phụ trách', color: 'bg-green-100 text-green-700' }],
      description: "Thực hiện Kế hoạch nhỏ, Công trình măng non, Hoạt động nhân đạo. Ghi nhận tài chính.",
      targetView: 'movements',
      buttonText: "Đến trang Phong trào",
      iconColor: "bg-green-50 border-green-100 text-green-600",
      actionClass: "bg-green-600 hover:bg-green-700 text-white shadow-green-200"
    },
    {
      id: 6,
      title: "Báo cáo & Tổng kết",
      roles: [{ role: 'Tổng phụ trách', color: 'bg-pink-100 text-pink-700' }],
      description: "Tổng hợp số liệu thi đua, viết báo cáo sơ kết/tổng kết năm học.",
      targetView: 'activities',
      buttonText: "Tạo báo cáo",
      iconColor: "bg-pink-50 border-pink-100 text-pink-600",
      actionClass: "bg-pink-600 hover:bg-pink-700 text-white shadow-pink-200"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-white/20">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-slate-50 to-white">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Map className="text-blue-600" /> Quy trình Công tác Đội
            </h2>
            <p className="text-sm text-slate-500 mt-1 font-medium">Lộ trình theo Sổ Liên Đội tiêu chuẩn</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-slate-50/30">
          <div className="relative pl-4">
            <div className="absolute left-[2.75rem] top-4 bottom-4 w-0.5 bg-gradient-to-b from-indigo-200 via-purple-200 to-slate-200" />
            {steps.map((step) => (
              <div key={step.id} className="relative flex gap-6 mb-8 last:mb-0 group">
                <div className={`relative z-10 flex-shrink-0 w-14 h-14 rounded-2xl border-4 ${step.iconColor} flex items-center justify-center font-bold text-xl shadow-sm group-hover:scale-110 transition-transform duration-300 bg-white`}>
                  {step.id}
                </div>
                <div className="flex-1 bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-blue-100 transition-all group-hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-slate-800">{step.title}</h3>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {step.roles.map((r, i) => (
                        <span key={i} className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${r.color}`}>
                          {r.role}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">{step.description}</p>
                  <Button 
                    variant="custom" 
                    className={`px-4 py-2 text-sm font-bold rounded-lg transition-all shadow-sm hover:shadow-lg transform active:scale-95 ${step.actionClass}`}
                    onClick={() => {
                      onNavigate(step.targetView as any);
                      onClose();
                    }}
                  >
                    {step.buttonText} <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
             <div className="relative flex gap-6 mt-4 items-center">
                <div className="relative z-10 flex-shrink-0 w-14 h-14 rounded-full bg-green-100 border-4 border-white flex items-center justify-center text-green-600 shadow-md">
                  <CheckCircle2 size={28} />
                </div>
                <div className="flex items-center bg-green-50 px-4 py-2 rounded-lg border border-green-100">
                  <span className="font-bold text-green-700 text-sm uppercase tracking-wider">Hoàn thành sổ sách</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- ROLE DESCRIPTION MODAL ---
const RoleDescriptionModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const roles = [
    { role: 'Tổng phụ trách (TPT)', desc: 'Quản trị viên cao nhất. Toàn quyền quản lý, lập kế hoạch, thiết lập thông tin chung và phê duyệt sổ sách.', color: 'bg-purple-100 text-purple-700' },
    { role: 'Thư ký', desc: 'Hỗ trợ soạn thảo văn bản, ghi biên bản họp. Có quyền chỉnh sửa trong mục Văn bản & Biểu mẫu.', color: 'bg-teal-100 text-teal-700' },
    { role: 'Ban Giám Hiệu (BGH)', desc: 'Quyền xem (Read-only). Theo dõi báo cáo, thống kê và kiểm tra hoạt động của Liên đội.', color: 'bg-slate-100 text-slate-700' },
    { role: 'Giáo viên chủ nhiệm (GVCN)', desc: 'Ký duyệt các biên bản liên quan.', color: 'bg-blue-100 text-blue-700' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-slate-50 to-white">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Users className="text-blue-600" size={20} /> Mô tả các vai trò
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar bg-slate-50/30">
          {roles.map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-all">
               <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-bold uppercase px-2 py-1 rounded-full ${item.color}`}>
                    {item.role}
                  </span>
               </div>
               <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-slate-100 bg-white flex justify-end">
           <Button onClick={onClose} variant="ghost" className="text-slate-500 hover:bg-slate-100">Đóng</Button>
        </div>
      </div>
    </div>
  );
};

// Internal Collapsible Section Component
interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  icon?: any;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ title, children, defaultOpen = false, icon: Icon }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-200 hover:shadow-md">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-6 py-4 flex justify-between items-center transition-colors duration-300 ${
          isOpen 
            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white' 
            : 'bg-white text-slate-700 hover:bg-slate-50'
        }`}
      >
        <div className="flex items-center gap-3">
          {Icon && <Icon size={20} className={isOpen ? "text-blue-200" : "text-blue-500"} />}
          <h3 className="text-lg font-bold">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium opacity-80 uppercase tracking-wider">{isOpen ? "Thu gọn" : "Mở rộng"}</span>
          {isOpen ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </div>
      </button>
      {isOpen && (
        <div className="p-6 border-t border-slate-100 animate-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </div>
  );
};

// 2. GENERAL INFO VIEW
const GeneralInfoView: React.FC<{ 
  data: GeneralInfo, 
  stats: OrganizationalStats, 
  userRole: UserRole, 
  onUpdateInfo: (info: GeneralInfo) => void,
  onUpdateStats: (stats: OrganizationalStats) => void
}> = ({ data, stats, userRole, onUpdateInfo, onUpdateStats }) => {
  const isReadOnly = userRole !== UserRole.TPT;

  const handleInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (isReadOnly) return;
    onUpdateInfo({ ...data, [e.target.name]: e.target.value });
  };

  const handleStatChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isReadOnly) return;
    onUpdateStats({ ...stats, [e.target.name]: Number(e.target.value) });
  };

  return (
    <div className="space-y-6">
      <CollapsibleSection title="Thông tin chung Liên đội" icon={School} defaultOpen={true}>
        <div className="space-y-6">
          
          {/* Row 1: Identity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative group">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 flex items-center justify-between">
                <span>Tên trường</span>
                <span className="text-[10px] font-normal text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded flex items-center gap-1"><Lock size={10}/> CSDL ngành</span>
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  value={data.schoolName} 
                  disabled={true} 
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 font-medium focus:outline-none cursor-not-allowed" 
                />
                <School className="absolute left-3 top-2.5 text-slate-400" size={18} />
                <div className="absolute right-3 top-2.5 text-slate-400">
                    <Shield size={16} />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Tên Liên đội</label>
              <div className="relative">
                <input 
                  type="text" 
                  name="teamName" 
                  value={data.teamName} 
                  onChange={handleInfoChange} 
                  disabled={isReadOnly} 
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-800 font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm placeholder:font-normal placeholder:text-slate-300"
                  placeholder="VD: Liên đội Kim Đồng"
                />
                <Flag className="absolute left-3 top-2.5 text-blue-500" size={18} />
              </div>
            </div>
          </div>

          {/* Row 2: Theme (Highlighted) */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-1 rounded-xl shadow-sm">
            <div className="bg-white/60 p-4 rounded-lg backdrop-blur-sm">
               <label className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase mb-2">
                  <Sparkles size={14} /> Chủ đề năm học
               </label>
               <textarea 
                  name="theme" 
                  value={data.theme} 
                  onChange={handleInfoChange} 
                  disabled={isReadOnly} 
                  rows={2}
                  className="w-full p-3 bg-transparent border-b-2 border-blue-200 text-blue-600 font-bold text-lg focus:border-blue-500 outline-none transition-all resize-none placeholder:font-normal placeholder:text-blue-200" 
                  placeholder="Nhập chủ đề năm học..."
               />
            </div>
          </div>

          {/* Row 3: Biography */}
          <div>
             <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                Tiểu sử Anh hùng / Truyền thống
             </label>
             <div className="relative">
                <textarea 
                  name="biography" 
                  value={data.biography} 
                  onChange={handleInfoChange} 
                  rows={5} 
                  disabled={isReadOnly} 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-y text-sm leading-relaxed shadow-inner" 
                  placeholder="Tóm tắt tiểu sử anh hùng mà Liên đội mang tên hoặc truyền thống nhà trường..." 
                />
                <div className="absolute bottom-3 right-3 text-xs text-slate-400 pointer-events-none bg-white/80 px-2 py-1 rounded">
                   Page 4
                </div>
             </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Thống kê số liệu tổ chức" icon={Users} defaultOpen={false}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           <div>
              <label className="text-xs text-slate-500 font-medium uppercase">Tổng số HS</label>
              <input type="number" name="totalStudents" value={stats.totalStudents} onChange={handleStatChange} disabled={isReadOnly} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-slate-700" />
           </div>
           <div>
              <label className="text-xs text-slate-500 font-medium uppercase">Trong đó Nữ</label>
              <input type="number" name="totalStudentsFemale" value={stats.totalStudentsFemale} onChange={handleStatChange} disabled={isReadOnly} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-slate-700" />
           </div>
           <div>
              <label className="text-xs text-slate-500 font-medium uppercase">Tổng số Đội viên</label>
              <input type="number" name="totalMembers" value={stats.totalMembers} onChange={handleStatChange} disabled={isReadOnly} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-slate-700" />
           </div>
           <div>
              <label className="text-xs text-slate-500 font-medium uppercase">Đội viên Nữ</label>
              <input type="number" name="totalMembersFemale" value={stats.totalMembersFemale} onChange={handleStatChange} disabled={isReadOnly} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-slate-700" />
           </div>
           <div>
              <label className="text-xs text-slate-500 font-medium uppercase">Số lớp/Chi đội</label>
              <input type="number" name="totalClasses" value={stats.totalClasses} onChange={handleStatChange} disabled={isReadOnly} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-slate-700" />
           </div>
           <div>
              <label className="text-xs text-slate-500 font-medium uppercase">HS Dân tộc</label>
              <input type="number" name="ethnicStudents" value={stats.ethnicStudents} onChange={handleStatChange} disabled={isReadOnly} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-slate-700" />
           </div>
           <div>
              <label className="text-xs text-slate-500 font-medium uppercase">HS Nghèo</label>
              <input type="number" name="poorStudents" value={stats.poorStudents} onChange={handleStatChange} disabled={isReadOnly} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-slate-700" />
           </div>
           <div>
              <label className="text-xs text-slate-500 font-medium uppercase">Con chính sách</label>
              <input type="number" name="policyStudents" value={stats.policyStudents} onChange={handleStatChange} disabled={isReadOnly} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-slate-700" />
           </div>
        </div>
      </CollapsibleSection>
    </div>
  );
};

// 4. PERSONNEL VIEW (Enhanced with Specialized Teams)
const PersonnelView: React.FC<{ 
  members: Member[], 
  userRole: UserRole, 
  onUpdate: (m: Member[]) => void 
}> = ({ members, userRole, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<SpecializedTeam | 'ALL'>('ALL');
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newClass, setNewClass] = useState('');
  const [newRole, setNewRole] = useState<Role>(Role.MEMBER);
  const [newTeam, setNewTeam] = useState<SpecializedTeam>(SpecializedTeam.NONE);
  const [newNotes, setNewNotes] = useState('');

  // Auto-complete state for Name
  const [showNameSuggestions, setShowNameSuggestions] = useState(false);

  const canEdit = userRole === UserRole.TPT || userRole === UserRole.GVCN;

  const handleAddMember = () => {
    if (!newName.trim() || !newClass.trim()) return;

    onUpdate([...members, { 
      id: Date.now().toString(), 
      name: newName, 
      class: newClass, 
      role: newRole, 
      specializedTeam: activeTab === 'ALL' ? newTeam : activeTab,
      notes: newNotes 
    }]);
    
    // Reset Form
    setNewName('');
    setNewClass('');
    setNewRole(Role.MEMBER);
    setNewTeam(SpecializedTeam.NONE);
    setNewNotes('');
    setShowForm(false);
  };

  const filteredMembers = activeTab === 'ALL' 
    ? members 
    : members.filter(m => m.specializedTeam === activeTab);

  // Filter students for auto-complete
  const filteredStudents = MOCK_STUDENTS_DB.filter(s => 
    s.toLowerCase().includes(newName.toLowerCase())
  );

  return (
    <Card 
      title="Danh sách Đội hình" 
      action={canEdit ? <Button onClick={() => setShowForm(!showForm)}>{showForm ? 'Đóng' : '+ Thêm nhân sự'}</Button> : null}
    >
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4 border-b border-slate-100 no-scrollbar">
        {['ALL', ...Object.values(SpecializedTeam)].map((team: any) => (
           <button 
             key={team}
             onClick={() => {
               setActiveTab(team);
               if (team !== 'ALL') setNewTeam(team);
             }}
             className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                activeTab === team 
                  ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-200 transform scale-105' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
             }`}
           >
             {team === 'ALL' ? 'Tất cả' : team === 'Không' ? 'Đội viên thường' : team}
           </button>
        ))}
      </div>
      
      {/* Add Member Form */}
      {showForm && (
        <div className="bg-slate-50 p-6 rounded-xl border-2 border-indigo-100 shadow-xl mb-6 animate-in slide-in-from-top-2 bg-gradient-to-b from-white to-slate-50">
          <h4 className="text-sm font-bold uppercase text-indigo-800 mb-4 flex items-center gap-2">
            <Users size={16} className="text-indigo-600"/> Thêm hồ sơ nhân sự
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
            {/* Name Input with Search/Autocomplete */}
            <div className="lg:col-span-2 relative group">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Họ và tên</label>
              <div className="relative">
                <input 
                  className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all shadow-sm"
                  placeholder="Nhập tên hoặc tìm kiếm..."
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  onFocus={() => setShowNameSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowNameSuggestions(false), 200)}
                  autoFocus
                />
                <Search size={16} className="absolute left-3 top-2.5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              </div>
              {/* Suggestions Dropdown */}
              {showNameSuggestions && (
                <div className="absolute z-20 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl max-h-48 overflow-y-auto custom-scrollbar animate-in fade-in">
                   {filteredStudents.length > 0 ? (
                      filteredStudents.map((s, idx) => (
                        <div 
                          key={idx}
                          className="px-4 py-2 hover:bg-indigo-50 cursor-pointer text-sm text-slate-700 border-b border-slate-50 last:border-0 font-medium"
                          onClick={() => setNewName(s)}
                        >
                          {s}
                        </div>
                      ))
                   ) : (
                      <div className="px-4 py-3 text-xs text-slate-400 italic text-center">
                        Nhấn Enter để thêm tên mới
                      </div>
                   )}
                </div>
              )}
            </div>

            {/* Class Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Lớp</label>
              <select
                className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white shadow-sm cursor-pointer"
                value={newClass}
                onChange={e => setNewClass(e.target.value)}
              >
                <option value="">Chọn lớp</option>
                {AVAILABLE_CLASSES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Chức vụ</label>
              <select 
                className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white shadow-sm cursor-pointer"
                value={newRole}
                onChange={e => setNewRole(e.target.value as Role)}
              >
                {Object.values(Role).map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            {/* Specialized Team Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Đội chuyên trách</label>
              <select 
                className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white shadow-sm cursor-pointer disabled:opacity-50 disabled:bg-slate-100"
                value={activeTab === 'ALL' ? newTeam : activeTab}
                onChange={e => setNewTeam(e.target.value as SpecializedTeam)}
                disabled={activeTab !== 'ALL'}
              >
                {Object.values(SpecializedTeam).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

           <div className="mb-5">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Ghi chú</label>
              <input 
                className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 shadow-sm"
                placeholder="Ghi chú thêm về nhiệm vụ hoặc thành tích..."
                value={newNotes}
                onChange={e => setNewNotes(e.target.value)}
              />
            </div>
          <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
             <Button variant="ghost" onClick={() => setShowForm(false)}>Hủy bỏ</Button>
             <Button onClick={handleAddMember} variant="gradient" className="shadow-indigo-200">
               <Users size={16} /> Lưu hồ sơ
             </Button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
            <tr>
              <th className="px-4 py-3 rounded-tl-lg">Họ và tên</th>
              <th className="px-4 py-3">Lớp</th>
              <th className="px-4 py-3">Chức vụ</th>
              <th className="px-4 py-3">Đội chuyên trách</th>
              <th className="px-4 py-3">Ghi chú</th>
              {canEdit && <th className="px-4 py-3 text-right rounded-tr-lg">Xóa</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredMembers.map(m => (
              <tr key={m.id} className="hover:bg-indigo-50/50 transition-colors">
                <td className="px-4 py-3 font-bold text-slate-800">{m.name}</td>
                <td className="px-4 py-3">
                  <span className="bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded text-xs font-bold shadow-sm">{m.class}</span>
                </td>
                <td className="px-4 py-3 text-slate-600 font-medium">{m.role}</td>
                <td className="px-4 py-3">
                  {m.specializedTeam !== SpecializedTeam.NONE && (
                    <span className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-1 rounded-full text-xs border border-blue-100 font-bold shadow-sm whitespace-nowrap">
                      {m.specializedTeam}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-slate-400 italic">{m.notes}</td>
                {canEdit && (
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => onUpdate(members.filter(x => x.id !== m.id))} className="p-1.5 bg-white text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all border border-transparent hover:border-red-100 shadow-sm"><X size={14}/></button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

// 5. MOVEMENTS VIEW (Enhanced)
const MovementsView: React.FC<{
  movements: MovementRecord[],
  userRole: UserRole,
  onUpdate: (recs: MovementRecord[]) => void
}> = ({ movements, userRole, onUpdate }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterType, setFilterType] = useState<string>('ALL');
  
  // Form Data
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState<MovementRecord['type']>('KE_HOACH_NHO');
  const [newValue, setNewValue] = useState('');
  const [newClass, setNewClass] = useState('');
  
  const canEdit = userRole === UserRole.TPT || userRole === UserRole.GVCN;

  const addRecord = () => {
    if(!newName || !newValue || !newClass) return;
    onUpdate([...movements, {
      id: Date.now().toString(),
      name: newName,
      type: newType,
      value: newValue,
      class: newClass,
      date: new Date().toISOString().split('T')[0]
    }]);
    setNewName(''); setNewValue(''); setNewClass('');
    setIsFormOpen(false);
  };

  // Helper to group movements by Name and Type
  type GroupedMovement = { name: string; type: string; entries: MovementRecord[] };
  
  const groupedMovements = movements.reduce((acc: Record<string, GroupedMovement>, curr) => {
    const key = `${curr.name}|${curr.type}`;
    if (!acc[key]) {
      acc[key] = {
        name: curr.name,
        type: curr.type,
        entries: []
      };
    }
    acc[key].entries.push(curr);
    return acc;
  }, {} as Record<string, GroupedMovement>);

  const filteredGroups = (Object.values(groupedMovements) as GroupedMovement[]).filter((g) => 
    filterType === 'ALL' || g.type === filterType
  );

  const sumValues = (entries: MovementRecord[]) => {
    if (entries.length === 0) return '0';
    const firstVal = entries[0].value.toLowerCase();
    
    if (firstVal.includes('kg')) {
       const sum = entries.reduce((acc, e) => acc + (parseFloat(e.value) || 0), 0);
       return `${sum}kg`;
    }
    if (firstVal.includes('đ') || firstVal.includes('vnđ')) {
      // Remove non-digits
      const sum = entries.reduce((acc, e) => acc + (parseInt(e.value.replace(/[^0-9]/g, '')) || 0), 0);
      return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(sum);
    }
    return `${entries.length} lượt`;
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'KE_HOACH_NHO': return <Leaf size={24} />;
      case 'MANG_NON': return <Target size={24} />;
      case 'BAN_NGHEO': return <Heart size={24} />;
      default: return <Flag size={24} />;
    }
  };

  const getTypeLabel = (type: string) => {
     switch (type) {
        case 'KE_HOACH_NHO': return 'Kế hoạch nhỏ';
        case 'MANG_NON': return 'Công trình Măng non';
        case 'BAN_NGHEO': return 'Vì bạn nghèo';
        default: return 'Khác';
     }
  };

  const getTypeTheme = (type: string) => {
     switch (type) {
        case 'KE_HOACH_NHO': return {
          containerBorder: 'border-emerald-200',
          headerGradient: 'bg-gradient-to-br from-emerald-600 to-teal-600',
          iconBg: 'bg-white/20',
          textColor: 'text-white',
          badgeBg: 'bg-black/10 border border-white/20 backdrop-blur-md',
          totalColor: 'text-white',
          bodyBg: 'bg-emerald-50',
          entryBg: 'bg-white border-emerald-100 hover:border-emerald-300 text-slate-700 hover:shadow-md'
        };
        case 'MANG_NON': return {
          containerBorder: 'border-violet-200',
          headerGradient: 'bg-gradient-to-br from-violet-600 to-purple-600',
          iconBg: 'bg-white/20',
          textColor: 'text-white',
          badgeBg: 'bg-black/10 border border-white/20 backdrop-blur-md',
          totalColor: 'text-white',
          bodyBg: 'bg-violet-50',
          entryBg: 'bg-white border-violet-100 hover:border-violet-300 text-slate-700 hover:shadow-md'
        };
        case 'BAN_NGHEO': return {
          containerBorder: 'border-rose-200',
          headerGradient: 'bg-gradient-to-br from-rose-500 to-orange-500',
          iconBg: 'bg-white/20',
          textColor: 'text-white',
          badgeBg: 'bg-black/10 border border-white/20 backdrop-blur-md',
          totalColor: 'text-white',
          bodyBg: 'bg-rose-50',
          entryBg: 'bg-white border-rose-100 hover:border-rose-300 text-slate-700 hover:shadow-md'
        };
        default: return {
          containerBorder: 'border-slate-200',
          headerGradient: 'bg-gradient-to-br from-slate-600 to-slate-700',
          iconBg: 'bg-white/20',
          textColor: 'text-white',
          badgeBg: 'bg-white/10 border border-white/10',
          totalColor: 'text-white',
          bodyBg: 'bg-slate-50',
          entryBg: 'bg-white border-slate-200 hover:border-slate-300 text-slate-700 hover:shadow-md'
        };
     }
  };

  return (
    <div className="space-y-8">
      
      {/* Summary Cards - High Contrast/Pop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-2xl shadow-lg shadow-emerald-200 text-white relative overflow-hidden group transition-all hover:scale-[1.02]">
            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500"><Leaf size={100} /></div>
            <div className="relative z-10">
               <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                  <Leaf className="text-white" size={24} />
               </div>
               <h3 className="text-sm font-bold uppercase tracking-wider opacity-90 mb-1">Kế hoạch nhỏ</h3>
               <p className="text-4xl font-black">{movements.filter(m => m.type === 'KE_HOACH_NHO').length} <span className="text-base font-medium opacity-70">lượt</span></p>
            </div>
         </div>

         <div className="bg-gradient-to-br from-orange-500 to-rose-500 p-6 rounded-2xl shadow-lg shadow-orange-200 text-white relative overflow-hidden group transition-all hover:scale-[1.02]">
            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500"><Heart size={100} /></div>
            <div className="relative z-10">
               <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                  <Heart className="text-white" size={24} />
               </div>
               <h3 className="text-sm font-bold uppercase tracking-wider opacity-90 mb-1">Vì bạn nghèo</h3>
               <p className="text-4xl font-black">{movements.filter(m => m.type === 'BAN_NGHEO').length} <span className="text-base font-medium opacity-70">lượt</span></p>
            </div>
         </div>

         <div className="bg-gradient-to-br from-violet-500 to-purple-600 p-6 rounded-2xl shadow-lg shadow-purple-200 text-white relative overflow-hidden group transition-all hover:scale-[1.02]">
            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500"><Target size={100} /></div>
            <div className="relative z-10">
               <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
                  <Target className="text-white" size={24} />
               </div>
               <h3 className="text-sm font-bold uppercase tracking-wider opacity-90 mb-1">Công trình Măng non</h3>
               <p className="text-4xl font-black">{movements.filter(m => m.type === 'MANG_NON').length} <span className="text-base font-medium opacity-70">dự án</span></p>
            </div>
         </div>
      </div>

      <Card 
        title="Chi tiết Phong trào & Công trình" 
        action={
           <div className="flex gap-2">
              <div className="relative hidden md:block">
                <select 
                  value={filterType} 
                  onChange={e => setFilterType(e.target.value)}
                  className="pl-3 pr-8 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 outline-none cursor-pointer hover:bg-slate-100 transition-all appearance-none"
                >
                  <option value="ALL">Tất cả loại hình</option>
                  <option value="KE_HOACH_NHO">Kế hoạch nhỏ</option>
                  <option value="MANG_NON">Măng non</option>
                  <option value="BAN_NGHEO">Vì bạn nghèo</option>
                </select>
                <Filter size={12} className="absolute right-2.5 top-2 text-slate-400 pointer-events-none"/>
              </div>
              {canEdit && (
                 <Button onClick={() => setIsFormOpen(true)} className="py-1.5 px-3 text-xs h-auto shadow-indigo-100" variant="primary">
                    <Plus size={14}/> <span className="hidden sm:inline">Thêm mới</span>
                 </Button>
              )}
           </div>
        }
      >
        {isFormOpen && (
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 animate-in fade-in">
             <div className="flex justify-between items-center mb-3">
                <h4 className="text-xs font-bold uppercase text-slate-500">Ghi nhận kết quả phong trào</h4>
                <button onClick={() => setIsFormOpen(false)}><X size={16} className="text-slate-400 hover:text-slate-600"/></button>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                <div className="md:col-span-2">
                   <label className="text-[10px] font-bold text-slate-500 block mb-1 uppercase">Tên phong trào</label>
                   <input 
                      className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500" 
                      placeholder="VD: Thu gom giấy vụn đợt 1" 
                      value={newName} 
                      onChange={e => setNewName(e.target.value)} 
                      autoFocus
                   />
                </div>
                <div>
                   <label className="text-[10px] font-bold text-slate-500 block mb-1 uppercase">Loại</label>
                   <select className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 bg-white" value={newType} onChange={e => setNewType(e.target.value as any)}>
                     <option value="KE_HOACH_NHO">Kế hoạch nhỏ</option>
                     <option value="MANG_NON">Công trình Măng non</option>
                     <option value="BAN_NGHEO">Quỹ vì bạn nghèo</option>
                     <option value="KHAC">Khác</option>
                   </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                   <div>
                      <label className="text-[10px] font-bold text-slate-500 block mb-1 uppercase">Chi đội</label>
                      <input className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500" placeholder="5A" value={newClass} onChange={e => setNewClass(e.target.value)} />
                   </div>
                   <div>
                      <label className="text-[10px] font-bold text-slate-500 block mb-1 uppercase">Kết quả</label>
                      <input className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500" placeholder="20kg..." value={newValue} onChange={e => setNewValue(e.target.value)} />
                   </div>
                </div>
             </div>
             <div className="mt-3 flex justify-end">
                <Button onClick={addRecord} variant="secondary" className="py-1.5 text-xs">Lưu lại</Button>
             </div>
          </div>
        )}

        <div className="space-y-6">
          {filteredGroups.length === 0 ? (
             <div className="text-center py-10 text-slate-400 italic bg-slate-50 rounded-xl border border-dashed border-slate-200">
                Chưa có dữ liệu phong trào.
             </div>
          ) : (
            filteredGroups.map((group, idx) => {
               const theme = getTypeTheme(group.type);
               return (
                 <div key={idx} className={`border-2 rounded-2xl overflow-hidden shadow-sm transition-all mb-6 ${theme.containerBorder} ${theme.bodyBg}`}>
                    {/* Group Header with Colored Background */}
                    <div className={`px-6 py-5 flex justify-between items-center ${theme.headerGradient}`}>
                       <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl shadow-inner ${theme.iconBg}`}>
                             {getTypeIcon(group.type)}
                          </div>
                          <div>
                             <h4 className={`font-bold text-xl leading-tight ${theme.textColor}`}>{group.name}</h4>
                             <span className={`text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mt-2 ${theme.badgeBg} ${theme.textColor}`}>
                                {getTypeLabel(group.type)}
                             </span>
                          </div>
                       </div>
                       <div className="text-right">
                          <span className={`text-[11px] font-bold uppercase block mb-1 opacity-80 ${theme.textColor}`}>Tổng cộng</span>
                          <span className={`text-2xl font-black tracking-tight ${theme.totalColor}`}>{sumValues(group.entries)}</span>
                       </div>
                    </div>
                    
                    {/* Entries List */}
                    <div className="p-4 space-y-3">
                       {group.entries.map(entry => (
                          <div key={entry.id} className={`flex items-center justify-between px-5 py-4 rounded-xl border transition-all group ${theme.entryBg}`}>
                             <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold bg-slate-100 text-slate-500 border border-slate-200`}>
                                    {entry.class}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-slate-800">Lớp {entry.class}</span>
                                    <span className="text-xs text-slate-500 flex items-center gap-1">
                                        <Calendar size={10}/> {entry.date}
                                    </span>
                                </div>
                             </div>
                             <div className="flex items-center gap-6">
                                <span className={`font-black text-lg ${theme.entryBg.includes('emerald') ? 'text-emerald-600' : theme.entryBg.includes('violet') ? 'text-violet-600' : theme.entryBg.includes('rose') ? 'text-rose-600' : 'text-slate-700'}`}>
                                    {entry.value}
                                </span>
                                {canEdit && (
                                   <button 
                                     onClick={() => onUpdate(movements.filter(m => m.id !== entry.id))}
                                     className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 text-slate-300 hover:text-red-500 transition-colors"
                                   >
                                      <X size={16} />
                                   </button>
                                )}
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
               );
            })
          )}
        </div>
      </Card>
    </div>
  );
};

// 6. FINANCE VIEW (Optimized)
const FinanceView: React.FC<{
  records: FinanceRecord[],
  userRole: UserRole,
  onUpdate: (recs: FinanceRecord[]) => void
}> = ({ records, userRole, onUpdate }) => {
  const [filterType, setFilterType] = useState<'ALL' | 'IN' | 'OUT'>('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState<{content: string, amount: string, type: 'IN' | 'OUT', date: string}>({
    content: '', amount: '', type: 'IN', date: new Date().toISOString().split('T')[0]
  });

  const canEdit = userRole === UserRole.TPT;

  const totalIn = records.filter(r => r.type === 'IN').reduce((sum, r) => sum + r.amount, 0);
  const totalOut = records.filter(r => r.type === 'OUT').reduce((sum, r) => sum + r.amount, 0);
  const balance = totalIn - totalOut;

  const handleSave = () => {
    if (!formData.content || !formData.amount) return;
    onUpdate([...records, {
      id: Date.now().toString(),
      date: formData.date,
      content: formData.content,
      amount: parseInt(formData.amount.replace(/[^0-9]/g, '')),
      type: formData.type
    }]);
    setFormData({content: '', amount: '', type: 'IN', date: new Date().toISOString().split('T')[0]});
    setIsFormOpen(false);
  };
  
  const filteredRecords = records
    .filter(r => filterType === 'ALL' || r.type === filterType)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Chart Data
  const chartData = [
    { name: 'Tổng thu', value: totalIn },
    { name: 'Tổng chi', value: totalOut },
  ];

  return (
    <div className="space-y-8">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Balance Card */}
         <div className="md:col-span-1 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 transform scale-150"><Wallet size={120} /></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                 <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl">
                    <Wallet size={24} className="text-white" />
                 </div>
                 <span className="text-sm font-bold uppercase tracking-wider opacity-90">Quỹ hiện tại</span>
              </div>
              <p className="text-4xl font-extrabold mb-2 tracking-tight">
                 {balance.toLocaleString('vi-VN')} <span className="text-lg opacity-60 font-medium">VNĐ</span>
              </p>
              <p className="text-xs opacity-70 font-medium">Cập nhật mới nhất hôm nay</p>
            </div>
         </div>

         {/* Income Card */}
         <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm shadow-emerald-50 flex flex-col justify-center relative overflow-hidden group">
             <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-50 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-110"></div>
            <div className="flex items-center gap-3 mb-2 relative z-10">
               <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                  <TrendingUp size={20} />
               </div>
               <span className="text-xs font-bold text-slate-500 uppercase">Tổng thu</span>
            </div>
            <p className="text-3xl font-bold text-slate-800 relative z-10">{totalIn.toLocaleString()}</p>
            <div className="h-1 w-full bg-slate-100 mt-4 rounded-full overflow-hidden">
               <div className="h-full bg-emerald-500 w-full"></div>
            </div>
         </div>

         {/* Expense Card */}
         <div className="bg-white rounded-2xl p-6 border border-rose-100 shadow-sm shadow-rose-50 flex flex-col justify-center relative overflow-hidden group">
             <div className="absolute right-0 top-0 w-24 h-24 bg-rose-50 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-110"></div>
             <div className="flex items-center gap-3 mb-2 relative z-10">
               <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
                  <TrendingDown size={20} />
               </div>
               <span className="text-xs font-bold text-slate-500 uppercase">Tổng chi</span>
            </div>
            <p className="text-3xl font-bold text-slate-800 relative z-10">{totalOut.toLocaleString()}</p>
            <div className="h-1 w-full bg-slate-100 mt-4 rounded-full overflow-hidden">
               <div className="h-full bg-rose-500" style={{ width: `${totalIn > 0 ? (totalOut/totalIn)*100 : 0}%` }}></div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Main List Section */}
         <div className="lg:col-span-2 space-y-6">
             {/* Controls */}
             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex bg-slate-100 p-1 rounded-lg w-full sm:w-auto">
                   {['ALL', 'IN', 'OUT'].map(type => (
                      <button 
                        key={type}
                        onClick={() => setFilterType(type as any)}
                        className={`flex-1 sm:flex-none px-4 py-2 rounded-md text-xs font-bold transition-all ${
                           filterType === type 
                             ? 'bg-white text-slate-800 shadow-sm' 
                             : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {type === 'ALL' ? 'Tất cả' : type === 'IN' ? 'Nguồn thu' : 'Khoản chi'}
                      </button>
                   ))}
                </div>
                {canEdit && (
                   <Button onClick={() => setIsFormOpen(true)} variant="primary" className="w-full sm:w-auto shadow-blue-100">
                      <PlusCircle size={16} /> Ghi sổ
                   </Button>
                )}
             </div>

             {/* List */}
             <Card className="border-none shadow-md">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                        <tr>
                           <th className="px-6 py-4">Thời gian</th>
                           <th className="px-6 py-4">Nội dung</th>
                           <th className="px-6 py-4 text-right">Số tiền</th>
                           {canEdit && <th className="px-6 py-4 text-right"></th>}
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {filteredRecords.map((r) => (
                           <tr key={r.id} className="hover:bg-slate-50/80 transition-colors group">
                              <td className="px-6 py-4">
                                 <span className="text-sm font-medium text-slate-600 block">{r.date}</span>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-full shrink-0 ${r.type === 'IN' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                       {r.type === 'IN' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                                    </div>
                                    <span className="text-sm font-bold text-slate-800">{r.content}</span>
                                 </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                 <span className={`text-sm font-black ${r.type === 'IN' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {r.type === 'IN' ? '+' : '-'}{r.amount.toLocaleString()}
                                 </span>
                              </td>
                              {canEdit && (
                                 <td className="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => onUpdate(records.filter(x => x.id !== r.id))} className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                                       <X size={16} />
                                    </button>
                                 </td>
                              )}
                           </tr>
                        ))}
                        {filteredRecords.length === 0 && (
                           <tr>
                              <td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic">
                                 Không có dữ liệu giao dịch.
                              </td>
                           </tr>
                        )}
                     </tbody>
                  </table>
                </div>
             </Card>
         </div>

         {/* Chart Section */}
         <div className="space-y-6">
            <Card title="Thống kê thu chi">
               <div className="h-[300px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9"/>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} dy={10}/>
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#94a3b8'}} tickFormatter={(value) => `${value/1000}k`}/>
                        <RechartsTooltip 
                           cursor={{fill: '#f8fafc'}}
                           contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                        />
                        <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                           {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#ef4444'} />
                           ))}
                        </Bar>
                     </BarChart>
                  </ResponsiveContainer>
               </div>
               <div className="mt-4 flex items-center justify-center gap-6 text-xs font-medium text-slate-500">
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                     Thu: {Math.round((totalIn / (totalIn + totalOut || 1)) * 100)}%
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full bg-red-500"></div>
                     Chi: {Math.round((totalOut / (totalIn + totalOut || 1)) * 100)}%
                  </div>
               </div>
            </Card>
         </div>
      </div>

      {/* Add Transaction Modal */}
      {isFormOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 animate-in zoom-in-95 duration-200">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                     <CreditCard className="text-blue-600" size={20} /> Ghi chép sổ quỹ
                  </h3>
                  <button onClick={() => setIsFormOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
               </div>
               
               <div className="space-y-4">
                  <div>
                     <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Loại giao dịch</label>
                     <div className="grid grid-cols-2 gap-3">
                        <button 
                           onClick={() => setFormData({...formData, type: 'IN'})}
                           className={`py-2 rounded-lg text-sm font-bold border transition-all ${
                              formData.type === 'IN' 
                                 ? 'bg-emerald-50 border-emerald-200 text-emerald-700 ring-2 ring-emerald-100' 
                                 : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                           }`}
                        >
                           <ArrowDownLeft className="inline mr-1" size={16}/> Thu tiền
                        </button>
                        <button 
                           onClick={() => setFormData({...formData, type: 'OUT'})}
                           className={`py-2 rounded-lg text-sm font-bold border transition-all ${
                              formData.type === 'OUT' 
                                 ? 'bg-rose-50 border-rose-200 text-rose-700 ring-2 ring-rose-100' 
                                 : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                           }`}
                        >
                           <ArrowUpRight className="inline mr-1" size={16}/> Chi tiền
                        </button>
                     </div>
                  </div>

                  <div>
                     <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Số tiền</label>
                     <input 
                        type="text"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg font-bold text-lg text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="0"
                        value={formData.amount}
                        onChange={e => setFormData({...formData, amount: e.target.value})}
                        autoFocus
                     />
                  </div>

                  <div>
                     <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Nội dung chi tiết</label>
                     <input 
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="VD: Thu kế hoạch nhỏ..."
                        value={formData.content}
                        onChange={e => setFormData({...formData, content: e.target.value})}
                     />
                  </div>

                  <div>
                     <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Ngày ghi sổ</label>
                     <input 
                        type="date"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.date}
                        onChange={e => setFormData({...formData, date: e.target.value})}
                     />
                  </div>
               </div>

               <div className="mt-8 flex gap-3">
                  <Button variant="ghost" onClick={() => setIsFormOpen(false)} className="flex-1">Hủy</Button>
                  <Button variant="primary" onClick={handleSave} className="flex-1 shadow-lg">Lưu ghi chép</Button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

// --- MAIN APP COMPONENT ---

export default function App() {
  // Data State
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem('esodoi_data_v2');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  // UI State
  const [currentView, setCurrentView] = useState<'dashboard' | 'info' | 'personnel' | 'plans' | 'activities' | 'movements' | 'finance' | 'documents'>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isProcessOpen, setProcessOpen] = useState(false);
  const [isRoleInfoOpen, setRoleInfoOpen] = useState(false);
  const [isDataLoading, setDataLoading] = useState(false);
  
  // Role State (Mocking Authentication)
  const [userRole, setUserRole] = useState<UserRole>(UserRole.TPT);

  useEffect(() => {
    localStorage.setItem('esodoi_data_v2', JSON.stringify(data));
  }, [data]);

  const handleYearChange = (year: string) => {
    setDataLoading(true);
    // Simulate API/Data loading time
    setTimeout(() => {
      setData(prev => ({
        ...prev,
        generalInfo: { ...prev.generalInfo, year: year }
      }));
      setDataLoading(false);
    }, 600);
  };

  const views = {
    dashboard: <DashboardView data={data} userRole={userRole} />,
    info: <GeneralInfoView 
            data={data.generalInfo} 
            stats={data.stats} 
            userRole={userRole} 
            onUpdateInfo={(info) => setData({...data, generalInfo: info})} 
            onUpdateStats={(stats) => setData({...data, stats})}
          />,
    personnel: <PersonnelView members={data.members} userRole={userRole} onUpdate={(members) => setData({...data, members})} />,
    plans: <PlansView plans={data.plans} theme={data.generalInfo.theme} focus={data.generalInfo.focus} userRole={userRole} onUpdate={(plans) => setData({...data, plans})} />,
    activities: <ActivitiesView 
            activities={data.activities} 
            userRole={userRole} 
            onAdd={(act) => setData({...data, activities: [act, ...data.activities]})}
            onUpdate={(act) => setData({...data, activities: data.activities.map(a => a.id === act.id ? act : a)})}
            onDelete={(id) => setData({...data, activities: data.activities.filter(a => a.id !== id)})}
          />, 
    movements: <MovementsView movements={data.movements} userRole={userRole} onUpdate={(movements) => setData({...data, movements})} />,
    finance: <FinanceView records={data.finance} userRole={userRole} onUpdate={(finance) => setData({...data, finance})} />,
    documents: <DocumentsView generalInfo={data.generalInfo} />
  };

  return (
    <div className="flex h-screen overflow-hidden font-sans text-slate-900 relative">
      <ProcessModal isOpen={isProcessOpen} onClose={() => setProcessOpen(false)} onNavigate={setCurrentView} />
      <RoleDescriptionModal isOpen={isRoleInfoOpen} onClose={() => setRoleInfoOpen(false)} />
      
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-100 transform transition-transform duration-300 ease-in-out flex flex-col ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} shadow-xl`}>
        {/* Sidebar Header with Gradient */}
        <div className="h-16 flex items-center px-6 bg-gradient-to-r from-blue-600 to-blue-500 shrink-0 shadow-md relative overflow-hidden">
           {/* Decor */}
           <div className="absolute top-0 right-0 w-16 h-16 bg-white opacity-10 rounded-full -mr-8 -mt-8"></div>
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-blue-600 font-extrabold mr-3 shadow-sm relative z-10">Đ</div>
          <span className="font-bold text-white text-lg tracking-tight relative z-10">SỔ CHI ĐỘI</span>
        </div>

        {/* NEW: Year Selector in Sidebar */}
        <div className="px-6 py-5 border-b border-slate-50">
          <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block tracking-wider flex items-center gap-1">
            <Calendar size={10} /> Năm học làm việc
          </label>
          <div className="relative">
            <select
              value={data.generalInfo.year}
              onChange={(e) => handleYearChange(e.target.value)}
              disabled={isDataLoading}
              className="w-full pl-3 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg appearance-none text-sm font-bold text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none shadow-sm transition-all cursor-pointer hover:bg-white hover:border-blue-200"
            >
               {AVAILABLE_YEARS.map(year => (
                 <option key={year} value={year}>{year}</option>
               ))}
            </select>
            <div className="absolute right-3 top-3 text-slate-400 pointer-events-none">
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        <div className="p-4 flex-1 overflow-y-auto custom-scrollbar">
          <nav className="space-y-1.5">
            <SidebarItem icon={LayoutDashboard} label="Tổng quan" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
            <SidebarItem icon={Settings} label="Thông tin chung" active={currentView === 'info'} onClick={() => setCurrentView('info')} />
            <SidebarItem icon={Calendar} label="Kế hoạch" active={currentView === 'plans'} onClick={() => setCurrentView('plans')} />
            <SidebarItem icon={Users} label="Nhân sự" active={currentView === 'personnel'} onClick={() => setCurrentView('personnel')} />
            <SidebarItem icon={Flag} label="Nhật ký Đội" active={currentView === 'activities'} onClick={() => setCurrentView('activities')} />
            <SidebarItem icon={Trophy} label="Phong trào" active={currentView === 'movements'} onClick={() => setCurrentView('movements')} />
            <SidebarItem icon={PiggyBank} label="Sổ quỹ" active={currentView === 'finance'} onClick={() => setCurrentView('finance')} />
            <SidebarItem icon={FileText} label="Văn bản & Biểu mẫu" active={currentView === 'documents'} onClick={() => setCurrentView('documents')} />
          </nav>
        </div>
        
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
               {userRole === UserRole.THU_KY ? 'TK' : userRole[0]}
             </div>
             <div>
               <p className="text-xs font-bold text-slate-700">
                 {userRole === UserRole.TPT ? 'Tổng phụ trách' : 
                  userRole === UserRole.THU_KY ? 'Thư ký' :
                  userRole === UserRole.BGH ? 'Ban Giám Hiệu' :
                  userRole === UserRole.GVCN ? 'Giáo viên chủ nhiệm' : userRole}
               </p>
               <p className="text-[10px] text-slate-400 font-medium">Trạng thái: Online</p>
             </div>
           </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-4 lg:px-8 shrink-0 z-20 sticky top-0 shadow-sm">
          <div className="flex items-center">
             <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="lg:hidden mr-4 text-slate-600"><Menu/></button>
             <h1 className="font-bold text-xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
               {currentView === 'dashboard' ? 'Tổng quan' : 
                currentView === 'info' ? 'Thông tin chung' :
                currentView === 'finance' ? 'Quản lý Quỹ Đội' :
                currentView === 'movements' ? 'Theo dõi Phong trào' :
                currentView === 'documents' ? 'Văn bản & Biểu mẫu' :
                'Quản lý'}
             </h1>
          </div>
          <div className="flex items-center gap-4">
            {/* Role Selector in Header */}
            <div className="hidden md:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500 uppercase whitespace-nowrap">Vai trò:</div>
                <select 
                    value={userRole} 
                    onChange={(e) => setUserRole(e.target.value as UserRole)} 
                    className="bg-transparent text-slate-800 text-sm font-bold focus:outline-none cursor-pointer min-w-[100px]"
                >
                    <option value={UserRole.TPT}>Tổng phụ trách</option>
                    <option value={UserRole.THU_KY}>Thư ký</option>
                    <option value={UserRole.BGH}>Ban giám hiệu</option>
                    <option value={UserRole.GVCN}>Giáo viên chủ nhiệm</option>
                </select>
            </div>
            
            <button 
               onClick={() => setRoleInfoOpen(true)}
               className="hidden md:flex items-center gap-2 text-xs font-bold text-indigo-600 bg-white border border-indigo-200 hover:bg-indigo-50 px-4 py-2 rounded-full transition-all shadow-sm hover:shadow-md"
            >
               <Info size={18} className="text-indigo-500" /> <span>Mô tả các vai trò</span>
            </button>

            <Button variant="primary" onClick={() => setProcessOpen(true)} className="rounded-full px-4 shadow-blue-200/50"><Map size={16}/> Quy trình</Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth relative">
          {/* Loading Overlay */}
          {isDataLoading && (
            <div className="absolute inset-0 z-50 bg-white/60 backdrop-blur-sm flex items-center justify-center flex-col animate-in fade-in duration-200">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-3" />
              <p className="text-slate-600 font-medium">Đang tải dữ liệu năm học {data.generalInfo.year}...</p>
            </div>
          )}

          <div className="max-w-6xl mx-auto">
             {views[currentView]}
          </div>
        </div>
      </main>
    </div>
  );
}
