
import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Heart, 
  Star, 
  Edit, 
  Trash2, 
  Plus, 
  Filter, 
  Search, 
  X,
  CheckCircle2,
  Clock,
  Flag
} from 'lucide-react';
import { Activity, ActivityType, UserRole } from '../types';
import { Button } from './Button';
import { Card } from './Card';

interface ActivitiesViewProps {
  activities: Activity[];
  userRole: UserRole;
  onAdd: (activity: Activity) => void;
  onDelete: (id: string) => void;
  onUpdate: (activity: Activity) => void;
}

const UNCLE_HO_TEACHINGS = [
  "Yêu tổ quốc, yêu đồng bào",
  "Học tập tốt, lao động tốt",
  "Đoàn kết tốt, kỷ luật tốt",
  "Giữ gìn vệ sinh thật tốt",
  "Khiêm tốn, thật thà, dũng cảm"
];

const ACTIVITY_TYPE_COLORS: Record<string, string> = {
  [ActivityType.CEREMONY]: "bg-red-100 text-red-700 border-red-200",
  [ActivityType.COMPETITION]: "bg-orange-100 text-orange-700 border-orange-200",
  [ActivityType.CHARITY]: "bg-pink-100 text-pink-700 border-pink-200",
  [ActivityType.TRAINING]: "bg-blue-100 text-blue-700 border-blue-200",
  [ActivityType.MEETING]: "bg-purple-100 text-purple-700 border-purple-200",
  [ActivityType.MOVEMENT]: "bg-green-100 text-green-700 border-green-200",
  [ActivityType.OTHER]: "bg-slate-100 text-slate-700 border-slate-200",
};

// Mapping for shorter display names to prevent wrapping issues
const SHORT_TYPE_LABELS: Record<string, string> = {
  [ActivityType.CEREMONY]: "Lễ hội - Chào cờ",
  [ActivityType.COMPETITION]: "Hội thi",
  [ActivityType.CHARITY]: "Từ thiện - Xã hội",
  [ActivityType.TRAINING]: "Tập huấn",
  [ActivityType.MEETING]: "Họp - Đại hội",
  [ActivityType.MOVEMENT]: "Phong trào", // Shortened from "Phong Trào (Kế hoạch nhỏ...)"
  [ActivityType.OTHER]: "Khác",
};

export const ActivitiesView: React.FC<ActivitiesViewProps> = ({ 
  activities, 
  userRole, 
  onAdd, 
  onDelete,
  onUpdate
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [formData, setFormData] = useState<Partial<Activity>>({
    type: ActivityType.CEREMONY,
    date: new Date().toISOString().split('T')[0],
    attendeesCount: 0,
    uncleHoTeachingsApplied: []
  });

  const canEdit = userRole === UserRole.TPT || userRole === UserRole.BCH;

  const handleEdit = (act: Activity) => {
    setFormData(act);
    setEditingId(act.id);
    setIsFormOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.date) return;

    const activityData = {
      id: editingId || Date.now().toString(),
      title: formData.title!,
      date: formData.date!,
      type: formData.type || ActivityType.OTHER,
      description: formData.description || '',
      attendeesCount: Number(formData.attendeesCount) || 0,
      uncleHoTeachingsApplied: formData.uncleHoTeachingsApplied || []
    } as Activity;

    if (editingId) {
      onUpdate(activityData);
    } else {
      onAdd(activityData);
    }
    resetForm();
  };

  const resetForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormData({
      type: ActivityType.CEREMONY,
      date: new Date().toISOString().split('T')[0],
      attendeesCount: 0,
      uncleHoTeachingsApplied: []
    });
  };

  const toggleTeaching = (teaching: string) => {
    const current = formData.uncleHoTeachingsApplied || [];
    if (current.includes(teaching)) {
      setFormData({ ...formData, uncleHoTeachingsApplied: current.filter(t => t !== teaching) });
    } else {
      setFormData({ ...formData, uncleHoTeachingsApplied: [...current, teaching] });
    }
  };

  // Filtering and Sorting
  const filteredActivities = useMemo(() => {
    return activities
      .filter(act => {
        const matchesType = filterType === 'ALL' || act.type === filterType;
        const matchesSearch = act.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              act.description?.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesType && matchesSearch;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [activities, filterType, searchTerm]);

  // Helper to get short name for 5 teachings
  const getTeachingShortName = (teaching: string) => {
    const index = UNCLE_HO_TEACHINGS.indexOf(teaching);
    return index !== -1 ? `Điều ${index + 1}` : teaching;
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Flag className="text-blue-600" /> Nhật ký Hoạt động
          </h2>
          <p className="text-sm text-slate-500 mt-1">Ghi lại hành trình và sự kiện của Liên đội</p>
        </div>
        
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
             <Search size={18} className="absolute left-3 top-2.5 text-slate-400" />
             <input 
               type="text" 
               placeholder="Tìm hoạt động..." 
               className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
               value={searchTerm}
               onChange={e => setSearchTerm(e.target.value)}
             />
          </div>
          <div className="relative">
             <select 
               className="pl-3 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none cursor-pointer appearance-none"
               value={filterType}
               onChange={e => setFilterType(e.target.value)}
             >
               <option value="ALL">Tất cả loại hình</option>
               {Object.values(ActivityType).map(t => (
                 <option key={t} value={t}>{SHORT_TYPE_LABELS[t] || t}</option>
               ))}
             </select>
             <Filter size={14} className="absolute right-3 top-3 text-slate-400 pointer-events-none"/>
          </div>
          {canEdit && (
            <Button onClick={() => setIsFormOpen(true)} variant="primary" className="shadow-blue-200">
              <Plus size={18} /> <span className="hidden sm:inline">Ghi nhật ký</span>
            </Button>
          )}
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-blue-50 to-white">
              <h3 className="font-bold text-lg text-blue-800 flex items-center gap-2">
                {editingId ? <Edit size={18}/> : <Plus size={18}/>} 
                {editingId ? 'Chỉnh sửa hoạt động' : 'Ghi nhật ký hoạt động mới'}
              </h3>
              <button onClick={resetForm} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar space-y-5">
              {/* Title & Date */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Tên hoạt động <span className="text-red-500">*</span></label>
                    <input 
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-800"
                      placeholder="VD: Lễ mít tinh kỷ niệm 26/3..."
                      value={formData.title || ''}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      autoFocus
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Ngày diễn ra <span className="text-red-500">*</span></label>
                    <input 
                      type="date"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                 </div>
              </div>

              {/* Type & Attendees */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Loại hình</label>
                    <select 
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700 cursor-pointer"
                      value={formData.type}
                      onChange={e => setFormData({...formData, type: e.target.value as ActivityType})}
                    >
                      {Object.values(ActivityType).map(t => (
                        <option key={t} value={t}>{SHORT_TYPE_LABELS[t] || t}</option>
                      ))}
                    </select>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Số lượng tham gia</label>
                    <div className="relative">
                      <input 
                        type="number"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700"
                        value={formData.attendeesCount}
                        onChange={e => setFormData({...formData, attendeesCount: Number(e.target.value)})}
                        placeholder="0"
                      />
                      <Users size={16} className="absolute left-3 top-3 text-slate-400"/>
                    </div>
                 </div>
              </div>

              {/* Description */}
              <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Mô tả chi tiết / Kết quả</label>
                 <textarea 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px] text-sm"
                    placeholder="Mô tả diễn biến chính, kết quả đạt được..."
                    value={formData.description || ''}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                 />
              </div>

              {/* Uncle Ho Teachings */}
              <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
                 <label className="block text-xs font-bold text-yellow-700 uppercase mb-3 flex items-center gap-2">
                   <Star size={14} className="fill-yellow-500 text-yellow-600"/> Áp dụng 5 điều Bác Hồ dạy
                 </label>
                 <div className="grid grid-cols-1 gap-2">
                    {UNCLE_HO_TEACHINGS.map(teaching => {
                      const isSelected = formData.uncleHoTeachingsApplied?.includes(teaching);
                      return (
                        <div 
                          key={teaching} 
                          onClick={() => toggleTeaching(teaching)}
                          className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all border ${
                             isSelected 
                               ? 'bg-white border-yellow-400 shadow-sm' 
                               : 'hover:bg-white border-transparent hover:border-yellow-200'
                          }`}
                        >
                           <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? 'bg-yellow-500 border-yellow-500 text-white' : 'border-slate-300 bg-white'}`}>
                              {isSelected && <CheckCircle2 size={12} />}
                           </div>
                           <span className={`text-sm font-medium ${isSelected ? 'text-yellow-900' : 'text-slate-600'}`}>{teaching}</span>
                        </div>
                      )
                    })}
                 </div>
              </div>

            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <Button variant="ghost" onClick={resetForm}>Hủy bỏ</Button>
              <Button variant="primary" onClick={handleSubmit} disabled={!formData.title || !formData.date}>
                {editingId ? 'Lưu thay đổi' : 'Lưu hoạt động'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Timeline View */}
      <div className="relative pl-4 md:pl-8 space-y-8">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-slate-200 to-slate-50" />

        {filteredActivities.length === 0 ? (
           <div className="relative ml-8 p-8 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                 <Clock className="text-slate-300" size={32}/>
              </div>
              <p className="text-slate-500 font-medium">Chưa có hoạt động nào được ghi nhận.</p>
              {canEdit && <button onClick={() => setIsFormOpen(true)} className="mt-2 text-blue-600 font-bold hover:underline text-sm">Thêm hoạt động đầu tiên</button>}
           </div>
        ) : (
          filteredActivities.map((act, index) => (
            <div key={act.id} className="relative group animate-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${index * 100}ms` }}>
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] md:-left-[5px] top-6 w-3 h-3 rounded-full bg-white border-2 border-blue-500 z-10 group-hover:scale-125 transition-transform shadow-sm"></div>

              <div className="ml-6 md:ml-10 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                {/* Card Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between p-5 border-b border-slate-50 gap-4 bg-gradient-to-r from-slate-50/50 to-white">
                   <div className="flex items-start gap-4">
                      {/* Date Box */}
                      <div className="flex flex-col items-center justify-center bg-white border border-blue-100 rounded-lg p-2 min-w-[60px] shadow-sm text-blue-700 shrink-0">
                         <span className="text-xs font-bold uppercase">{new Date(act.date).toLocaleString('vi', { month: 'short' })}</span>
                         <span className="text-2xl font-black leading-none">{new Date(act.date).getDate()}</span>
                         <span className="text-[10px] text-slate-400 font-medium">{new Date(act.date).getFullYear()}</span>
                      </div>

                      <div className="flex-1">
                         <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider whitespace-nowrap ${ACTIVITY_TYPE_COLORS[act.type]}`}>
                               {SHORT_TYPE_LABELS[act.type] || act.type}
                            </span>
                         </div>
                         <h3 className="text-lg font-bold text-slate-800 leading-tight">{act.title}</h3>
                      </div>
                   </div>
                   
                   {canEdit && (
                      <div className="flex items-center gap-1 self-end md:self-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                         <button onClick={() => handleEdit(act)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all"><Edit size={16}/></button>
                         <button onClick={() => onDelete(act.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"><Trash2 size={16}/></button>
                      </div>
                   )}
                </div>

                {/* Card Body */}
                <div className="p-5">
                   {act.description && (
                     <p className="text-slate-600 text-sm leading-relaxed mb-4 whitespace-pre-line">
                        {act.description}
                     </p>
                   )}

                   {/* Stats Footer */}
                   <div className="flex flex-wrap items-center gap-4 pt-2">
                      {act.attendeesCount > 0 && (
                        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full">
                           <Users size={14} className="text-blue-500"/> 
                           <span>{act.attendeesCount.toLocaleString()} tham dự</span>
                        </div>
                      )}
                      
                      {act.uncleHoTeachingsApplied && act.uncleHoTeachingsApplied.length > 0 && (
                        <div className="flex items-center gap-2">
                           <span className="text-xs text-slate-400 hidden sm:inline">|</span>
                           <div className="flex flex-wrap gap-1.5">
                              {act.uncleHoTeachingsApplied.map((t, i) => (
                                 <span 
                                  key={i} 
                                  className="flex items-center gap-1 text-[10px] font-bold text-yellow-700 bg-yellow-50 border border-yellow-100 px-2 py-1 rounded-full cursor-help whitespace-nowrap" 
                                  title={t}
                                 >
                                    <Star size={10} className="fill-yellow-500 text-yellow-500"/>
                                    <span>{getTeachingShortName(t)}</span>
                                 </span>
                              ))}
                           </div>
                        </div>
                      )}
                   </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
