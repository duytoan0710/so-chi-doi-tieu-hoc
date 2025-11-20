import React, { useState, useRef } from 'react';
import { 
  Calendar, 
  ChevronUp, 
  ChevronDown, 
  PlusCircle, 
  Edit, 
  X, 
  UserCheck, 
  Paperclip, 
  Trash2
} from 'lucide-react';
import { PlanItem, UserRole } from '../types';
import { Card } from './Card';
import { Button } from './Button';

// Mock Teachers List for Auto-complete
const TEACHERS_LIST = [
    "Cô Nguyễn Thị Lan (TPT Đội)",
    "Thầy Phạm Văn Hùng (Hiệu trưởng)",
    "Cô Trần Thu Hà (Phó HT)",
    "Cô Lê Thị Mận (GVCN 1A)",
    "Cô Hoàng Thị Mai (GVCN 1B)",
    "Thầy Nguyễn Đức Thắng (GVCN 2A)",
    "Cô Phan Thu Thảo (GVCN 2B)",
    "Cô Đặng Thị Hạnh (GVCN 3A)",
    "Thầy Trần Minh Tuấn (GVCN 4A)",
    "Cô Ngô Phương Lan (GVCN 5A)",
    "Ban Chỉ Huy Liên Đội",
    "Đội Sao Đỏ",
    "Chi đoàn Giáo viên"
];

export const PlansView: React.FC<{ 
  plans: PlanItem[], 
  theme: string, 
  focus: string, 
  userRole: UserRole, 
  onUpdate: (plans: PlanItem[]) => void 
}> = ({ plans, theme, focus, userRole, onUpdate }) => {
  const [expandedMonths, setExpandedMonths] = useState<number[]>([]);
  
  // Form State
  const [activeForm, setActiveForm] = useState<{ type: 'ADD' | 'EDIT' | null, month: number | null, planId: string | null }>({ type: null, month: null, planId: null });
  
  // Draft state including attachments
  const [draft, setDraft] = useState<{
    week: number;
    content: string;
    implementation: string;
    attachments: string[];
  }>({ week: 1, content: '', implementation: '', attachments: [] });

  // Teacher Selection State
  const [showTeacherSelect, setShowTeacherSelect] = useState(false);
  
  // File Input Ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canEdit = userRole === UserRole.TPT;
  const SCHOOL_MONTHS = [8, 9, 10, 11, 12, 1, 2, 3, 4, 5];

  const toggleMonth = (m: number) => {
    if (expandedMonths.includes(m)) {
      setExpandedMonths(prev => prev.filter(x => x !== m));
      if (activeForm.month === m) closeForm();
    } else {
      setExpandedMonths(prev => [...prev, m]);
    }
  };

  const openAddForm = (month: number) => {
    setActiveForm({ type: 'ADD', month, planId: null });
    setDraft({ week: 1, content: '', implementation: '', attachments: [] });
  };

  const openEditForm = (plan: PlanItem) => {
    setActiveForm({ type: 'EDIT', month: plan.month, planId: plan.id });
    setDraft({ 
      week: plan.week || 1, 
      content: plan.content, 
      implementation: plan.implementation || '',
      attachments: plan.attachments || []
    });
  };

  const closeForm = () => {
    setActiveForm({ type: null, month: null, planId: null });
    setDraft({ week: 1, content: '', implementation: '', attachments: [] });
    setShowTeacherSelect(false);
  };

  const handleSave = () => {
    if (!draft.content.trim() || !activeForm.month) return;

    let newPlans = [...plans];
    const month = activeForm.month;

    if (activeForm.type === 'EDIT' && activeForm.planId) {
       newPlans = newPlans.map(p => p.id === activeForm.planId ? {
         ...p,
         week: draft.week,
         content: draft.content,
         implementation: draft.implementation,
         attachments: draft.attachments
       } : p);
    } else {
       newPlans.push({
         id: Date.now().toString(),
         month: month,
         week: draft.week,
         content: draft.content,
         implementation: draft.implementation,
         status: 'pending',
         attachments: draft.attachments
       });
    }
    
    newPlans.sort((a, b) => {
        const monthOrderA = SCHOOL_MONTHS.indexOf(a.month);
        const monthOrderB = SCHOOL_MONTHS.indexOf(b.month);
        if (monthOrderA !== monthOrderB) return monthOrderA - monthOrderB;
        return (a.week || 0) - (b.week || 0);
    });

    onUpdate(newPlans);
    closeForm();
  };

  const handleDelete = (id: string) => {
    if(confirm("Xóa kế hoạch này?")) {
      onUpdate(plans.filter(p => p.id !== id));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map((f: any) => f.name);
      setDraft(prev => ({...prev, attachments: [...prev.attachments, ...newFiles]}));
    }
  };

  const removeFile = (fileName: string) => {
    setDraft(prev => ({...prev, attachments: prev.attachments.filter(f => f !== fileName)}));
  };

  // Filter teachers based on input
  const filteredTeachers = TEACHERS_LIST.filter(t => 
    t.toLowerCase().includes(draft.implementation.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="w-full space-y-4">
        <Card title="Kế hoạch hoạt động năm học" action={
           <div className="flex gap-2">
             <button onClick={() => setExpandedMonths([])} className="text-xs text-slate-500 hover:text-slate-800 underline">Thu gọn</button>
             <span className="text-slate-300">|</span>
             <button onClick={() => setExpandedMonths(SCHOOL_MONTHS)} className="text-xs text-slate-500 hover:text-slate-800 underline">Mở rộng</button>
           </div>
        }>
          <div className="space-y-4">
            {SCHOOL_MONTHS.map(month => {
               const monthlyPlans = plans.filter(p => p.month === month);
               const isExpanded = expandedMonths.includes(month);
               const isFormOpen = activeForm.month === month;

               return (
                 <div key={month} className={`border transition-all duration-200 rounded-xl overflow-hidden ${isExpanded ? 'border-indigo-200 shadow-sm bg-white' : 'border-slate-200 bg-white'}`}>
                    
                    {/* Month Header */}
                    <div 
                      onClick={() => toggleMonth(month)}
                      className={`w-full flex items-center justify-between px-4 py-3 cursor-pointer transition-colors ${isExpanded ? 'bg-indigo-50 text-indigo-900' : 'hover:bg-slate-50 text-slate-600'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`font-bold text-sm uppercase flex items-center gap-2`}>
                          <Calendar size={16} className={isExpanded ? "text-indigo-500" : "text-slate-400"} />
                          Tháng {month}
                        </div>
                        {monthlyPlans.length > 0 && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isExpanded ? 'bg-white text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                            {monthlyPlans.length} hoạt động
                          </span>
                        )}
                      </div>
                      {isExpanded ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
                    </div>
                    
                    {/* Month Content */}
                    {isExpanded && (
                      <div className="p-4 border-t border-indigo-100 bg-white">
                         
                         {/* Add Button (Visible when form closed) */}
                         {canEdit && !isFormOpen && (
                           <button 
                             onClick={() => openAddForm(month)}
                             className="w-full py-2 mb-4 border-2 border-dashed border-indigo-200 rounded-lg text-indigo-500 font-semibold text-sm hover:bg-indigo-50 hover:border-indigo-300 transition-all flex items-center justify-center gap-2"
                           >
                             <PlusCircle size={16} /> Thêm hoạt động Tháng {month}
                           </button>
                         )}

                         {/* Input Form */}
                         {isFormOpen && (
                            <div className="mb-6 bg-white p-6 rounded-xl border-2 border-indigo-100 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200 relative">
                              
                              <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-100">
                                <h4 className="text-sm font-bold uppercase text-indigo-800 flex items-center gap-2">
                                  {activeForm.type === 'EDIT' ? <Edit size={18} className="text-indigo-600"/> : <PlusCircle size={18} className="text-indigo-600"/>}
                                  {activeForm.type === 'EDIT' ? 'CẬP NHẬT HOẠT ĐỘNG' : 'THÊM HOẠT ĐỘNG MỚI'}
                                </h4>
                                <button onClick={closeForm} className="p-1.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                                  <X size={18}/>
                                </button>
                              </div>
                              
                              <div className="space-y-5">
                                {/* Top Row: Time & Who */}
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                  <div className="md:col-span-3">
                                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1.5">Thời gian</label>
                                    <div className="relative">
                                       <select 
                                        value={draft.week}
                                        onChange={(e) => setDraft({...draft, week: Number(e.target.value)})}
                                        className="w-full pl-3 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none cursor-pointer shadow-sm"
                                      >
                                        {[1,2,3,4].map(w => <option key={w} value={w}>Tuần {w}</option>)}
                                      </select>
                                      <ChevronDown size={14} className="absolute right-3 top-4 text-slate-400 pointer-events-none" />
                                    </div>
                                  </div>

                                  <div className="md:col-span-9 relative">
                                     <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1.5">Phân công thực hiện</label>
                                     <div className="relative group">
                                        <input 
                                          type="text" 
                                          value={draft.implementation}
                                          onChange={(e) => {
                                            setDraft({...draft, implementation: e.target.value});
                                            setShowTeacherSelect(true);
                                          }}
                                          onFocus={() => setShowTeacherSelect(true)}
                                          onBlur={() => setTimeout(() => setShowTeacherSelect(false), 200)}
                                          placeholder="Chọn từ danh sách hoặc nhập tên..."
                                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:font-normal font-medium shadow-sm"
                                        />
                                        <UserCheck size={16} className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-indigo-500 transition-colors"/>
                                     </div>
                                     
                                     {/* Suggestion List */}
                                     {showTeacherSelect && (
                                       <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl max-h-48 overflow-y-auto custom-scrollbar">
                                         {filteredTeachers.length > 0 ? (
                                            filteredTeachers.map((teacher, idx) => (
                                              <div 
                                                key={idx}
                                                className="px-4 py-2.5 hover:bg-indigo-50 cursor-pointer text-sm text-slate-700 border-b border-slate-50 last:border-0"
                                                onClick={() => {
                                                  setDraft({...draft, implementation: teacher});
                                                  setShowTeacherSelect(false);
                                                }}
                                              >
                                                {teacher}
                                              </div>
                                            ))
                                         ) : (
                                            <div className="px-4 py-3 text-xs text-slate-400 italic text-center">Không tìm thấy kết quả phù hợp</div>
                                         )}
                                       </div>
                                     )}
                                  </div>
                                </div>

                                {/* Middle Row: Content */}
                                <div>
                                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1.5">Nội dung công việc</label>
                                  <div className="relative">
                                      <textarea 
                                        value={draft.content}
                                        onChange={(e) => setDraft({...draft, content: e.target.value})}
                                        placeholder="Nhập chi tiết nội dung hoạt động..."
                                        rows={3}
                                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400 resize-none shadow-sm"
                                        autoFocus
                                      />
                                  </div>
                                </div>

                                {/* Bottom Row: Attachments & Actions */}
                                <div className="flex flex-col md:flex-row items-center justify-between pt-2 gap-4">
                                   <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                                      <input 
                                            type="file" 
                                            multiple 
                                            ref={fileInputRef} 
                                            className="hidden" 
                                            onChange={handleFileChange}
                                          />
                                      <button 
                                        onClick={() => fileInputRef.current?.click()}
                                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 border-dashed rounded-lg text-sm font-medium text-slate-600 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 transition-all"
                                      >
                                        <Paperclip size={16} />
                                        Đính kèm
                                      </button>
                                      
                                      {draft.attachments.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                          {draft.attachments.map((file, idx) => (
                                              <span key={idx} className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs border border-blue-100">
                                                  <span className="max-w-[100px] truncate">{file}</span>
                                                  <button onClick={() => removeFile(file)}><X size={12} className="hover:text-red-500"/></button>
                                              </span>
                                          ))}
                                        </div>
                                      )}
                                   </div>

                                   <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                                      <Button variant="ghost" onClick={closeForm} className="text-slate-500 hover:bg-slate-100">Hủy</Button>
                                      <Button 
                                        onClick={handleSave} 
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow-lg shadow-indigo-200 font-semibold"
                                        disabled={!draft.content}
                                      >
                                        {activeForm.type === 'EDIT' ? 'Lưu thay đổi' : 'Thêm mới'}
                                      </Button>
                                   </div>
                                </div>
                              </div>
                            </div>
                         )}

                         {/* List Items */}
                         <div className="space-y-3">
                            {monthlyPlans.length === 0 ? (
                              <div className="text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                                <p className="text-slate-400 text-sm italic">Chưa có kế hoạch nào trong tháng này.</p>
                              </div>
                            ) : (
                              monthlyPlans.map(plan => {
                                const isEditing = activeForm.planId === plan.id;
                                if (isEditing) return null;
                                
                                return (
                                  <div 
                                    key={plan.id} 
                                    className={`group relative flex flex-col md:flex-row items-start gap-4 p-5 rounded-2xl border transition-all duration-200 ${
                                        activeForm.planId === plan.id ? 'opacity-40 pointer-events-none' : ''
                                    } ${
                                        // Prominent background as requested
                                        'bg-indigo-50 border-indigo-100 hover:bg-indigo-100/80 hover:border-indigo-200 hover:shadow-md'
                                    }`}
                                  >
                                    {/* Time Badge */}
                                    <div className="flex flex-row md:flex-col items-center md:items-start gap-2 md:w-24 shrink-0">
                                       <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Thời gian</span>
                                       <span className="bg-white text-slate-700 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm border border-slate-100 min-w-[60px] text-center">
                                          Tuần {plan.week}
                                       </span>
                                    </div>
                                    
                                    {/* Main Content */}
                                    <div className="flex-1 w-full">
                                       <h5 className="text-slate-800 font-bold text-base leading-snug mb-3">{plan.content}</h5>
                                       <div className="flex flex-wrap gap-2 items-center">
                                         {plan.implementation && (
                                           <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
                                              <UserCheck size={14} className="text-slate-400" />
                                              <span>{plan.implementation}</span>
                                           </div>
                                         )}
                                         {plan.attachments && plan.attachments.length > 0 && (
                                           <div className="flex items-center gap-1.5 text-xs font-medium text-blue-600 bg-blue-100/80 px-3 py-1.5 rounded-full border border-blue-200 shadow-sm">
                                              <Paperclip size={14} />
                                              <span>{plan.attachments.length} tệp đính kèm</span>
                                           </div>
                                         )}
                                       </div>
                                    </div>
                                    
                                    {/* Hover Actions */}
                                    {canEdit && (
                                      <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => openEditForm(plan)} className="p-2 bg-white text-slate-400 hover:text-blue-600 hover:shadow-md rounded-full transition-all">
                                          <Edit size={14} />
                                        </button>
                                        <button onClick={() => handleDelete(plan.id)} className="p-2 bg-white text-slate-400 hover:text-red-600 hover:shadow-md rounded-full transition-all">
                                          <Trash2 size={14} />
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                );
                              })
                            )}
                         </div>
                      </div>
                    )}
                 </div>
               )
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};