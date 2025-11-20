
import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  Copy, 
  Check, 
  Printer, 
  Calendar, 
  ChevronDown, 
  Plus, 
  ArrowLeft, 
  Save, 
  Eye, 
  Edit, 
  Trash2,
  FileSignature,
  Briefcase,
  Target,
  Users,
  MessageSquare,
  Upload,
  PenTool,
  RefreshCcw,
  Image as ImageIcon,
  Layout,
  ListPlus,
  Award,
  BookOpen,
  Info,
  UserCheck,
  Star
} from 'lucide-react';
import { Button } from './Button';
import { GeneralInfo } from '../types';

// --- Constants ---
const AVAILABLE_CLASSES = [
  "3A", "3B", "3C", 
  "4A", "4B", "4C", 
  "5A", "5B", "5C"
];

// Default Texts
const DEFAULT_THEME = `“Thiếu nhi Việt Nam
Học tập tốt, rèn luyện chăm”`;

const DEFAULT_MONTHLY_THEMES = `Tháng 9: Vui bước đến trường
Tháng 10: Chăm ngoan học giỏi
Tháng 11: Tôn sư trọng đạo
Tháng 12: Uống nước nhớ nguồn
Tháng 1-2: Mừng Đảng, mừng Xuân
Tháng 3: Tiến bước lên Đoàn
Tháng 4: Mừng non sông thống nhất
Tháng 5: Thiếu nhi Tây Hòa vâng lời Bác dạy
Tháng 6-7-8: Hè vui an toàn`;

const DEFAULT_PROGRAMS = [
  {
    id: '1',
    name: 'Chương trình 1: Tự hào truyền thống, tiếp bước cha anh.',
    content: `- Thực hiện phong trào “Em yêu lịch sử Việt Nam”, tham gia tốt các hoạt động do liên đội tổ chức chào mừng các ngày lễ lớn trong năm.
- Tiếp tục thực hiện phong trào “Thiếu nhi Việt Nam thi đua thực hiện tốt 5 điều Bác Hồ dạy”... tham gia phong trào “Kế hoạch nhỏ”.
- Tham gia các hoạt động hướng về biển đảo Việt Nam trong thiếu nhi thông qua triển khai phong trào “Em yêu biển đảo Việt Nam”.`
  },
  {
    id: '2',
    name: 'Chương trình 2: Luyện rèn tri thức, vững bước tương lai.',
    content: `- Phát huy tính chủ động, sáng tạo và đề cao vai trò tự học tập, tự rèn luyện.
- Tiếp tục đẩy mạnh hiệu quả phong trào thi đua "Xây dựng trường học thân thiện, học sinh tích cực“.
- 100% đội viên tham gia sinh hoạt 15 phút đầu giờ, không bỏ giờ, bỏ tiết.`
  },
  {
    id: '3',
    name: 'Chương trình 3: Vui khỏe an toàn, học ngàn điều hay.',
    content: `- Tham gia các hoạt động tuyên truyền về Luật an toàn giao thông.
- Đẩy mạnh các hoạt động tham gia giữ gìn vệ sinh học đường, trồng, chăm sóc, bảo vệ cây xanh.
- Tổ chức và tham gia các hoạt động giáo dục về văn hóa dân gian.`
  },
  {
    id: '4',
    name: 'Chương trình 4: Xây dựng Đội mạnh, tiến bước lên Đoàn.',
    content: `- Triển khai chương trình rèn luyện đội viên theo quy định.
- Tham gia tốt hội thi kỹ năng chuyên môn Đội cấp trường.
- Xây dựng quỹ đội và công trình măng non.`
  }
];

const DEFAULT_EMULATION_TARGETS = [
  "1. Chi đội thực hiện ít nhất 01 phần việc măng non chào mừng thành công Đại hội Đoàn các cấp, nhiệm kỳ 20... - 20...",
  "2. Chi đội tổ chức bầu chọn, tuyên dương đội viên \"Cháu ngoan Bác Hồ\" vào cuối học kỳ và cuối năm học. Có từ 60% trở lên đội viên đạt danh hiệu \"Cháu ngoan Bác Hồ\".",
  "3. Chi đội có hình thức tuyên truyền hiệu quả về phòng chống bạo lực, xâm hại trẻ em, đuối nước và tai nạn thương tích cho học sinh.",
  "4. Chi đội triển khai có hiệu quả phong trào \"Kế hoạch nhỏ\" và \"Măng non, thắp sáng ước mơ\".",
  "5. Chi đội có ít nhất 01 mô hình \"Giúp bạn đến trường\".",
  "6. Chi đội tổ chức ít nhất 01 mô hình giáo dục kỹ năng, thực hành kỹ năng xã hội cho thiếu nhi.",
  "7. Chi đội tham gia Hội thi Nghi thức Đội và kể chuyện sách thiếu nhi do Liên đội tổ chức.",
  "8. Các cán bộ Đội tham gia bồi dưỡng, tập huấn về nghi thức, nghiệp vụ, kỹ năng đội viên; tham gia sinh hoạt câu lạc bộ \"Chỉ huy Đội\" đầy đủ, nghiêm túc.",
  "9. Đội viên, học sinh thực hiện tốt nội quy của nhà trường. Chi đội thực hiện tốt chủ đề năm học của Đội: \"Thiếu nhi ... thi đua làm theo 5 điều Bác Hồ dạy\" bằng cách phát động phong trào \"Nhà em treo ảnh Bác Hồ\", phong trào \"Nghìn việc tốt\" và cho học sinh đăng ký thực hiện tốt 5 điều Bác Hồ dạy.",
  "10. Chi đội thực hiện các kế hoạch mà Liên Đội đề ra và đạt hiệu quả từ 85% trở lên.",
  "11. Chi đội thực hiện chương trình rèn luyện đội viên. Tích cực phát triển đội với theo kế hoạch của Liên đội. 80% đội viên đạt từ 3 chuyên hiệu trở lên. Đăng ký số đội viên được kết nạp mới trong năm: 8",
  "12. Phối hợp với TPT trong mọi hoạt động của Đội.",
  "13. Chi đội tham gia thi HKPĐ cấp trường và tham gia văn nghệ \"mừng Đảng, mừng xuân\".",
  "14. Thực hiện chế độ thông tin báo cáo kịp thời với Liên đội.",
  "15. Mỗi đội viên nộp tiền quỹ Đội 1000 đồng/ tháng theo 2 học kỳ (HKI và HKII có lập danh sách ký nộp), đội viên mới kết nạp vào tháng nào thì nộp bắt đầu từ tháng đó.",
  "16. Tham gia làm vệ sinh Đài tưởng niệm liệt sỹ khi có phân công.",
  "17. Duy trì sĩ số 100 %.",
  "18. Về 2 mặt giáo dục: - Học tập: HTT: 1 HT: 12 CHT: 0 - Hạnh kiểm: Thực hiện đầy đủ: 13/13",
  "19. GVCN đạt danh hiệu: Lao động Tiên tiến",
  "20. Chi đội đăng ký: Đạt danh hiệu chi đội mạnh."
];

// --- Types & Interfaces ---

interface DocumentsViewProps {
  generalInfo: GeneralInfo;
}

interface Absentee {
  id: string;
  name: string;
  hasReason: boolean;
  reason: string;
}

interface ProgramContent {
  id: string;
  name: string;
  content: string;
}

// Structure of the specific "Congress Minutes" document
interface CongressMinutesData {
  docType: 'MINUTES' | 'PROGRAM' | 'REGISTER'; // Toggle between Minutes, Program, and Register
  
  district: string;
  school: string;
  teamName: string;
  className: string;
  day: number;
  month: number;
  year: number;
  schoolYear: string;
  
  // Delegates
  guestDelegates: string; // Đại biểu mời
  totalMembers: number; // Tổng số đội viên chi đội
  absentees: Absentee[]; // Danh sách vắng
  
  // Personnel
  commander: string;
  chairman: string;
  secretary: string;
  reporter: string;
  resolutionReader: string;
  
  // Targets
  targetConductTotal: number;
  targetConductGood: number;
  targetConductFair: number;
  targetConductAvg: number;
  targetConductWeak: number;

  targetAcademicTotal: number;
  targetAcademicGood: number;
  targetAcademicFair: number;
  targetAcademicAvg: number;
  targetAcademicWeak: number;
  
  // Lists
  committeeMembers: string[];
  higherDelegates: string[];

  // Speeches
  delegateOpinion: string;
  teacherOpinion: string;

  // Program Content
  themeText: string;
  monthlyThemes: string; // Chủ điểm tháng
  programs: ProgramContent[]; // Dynamic programs array

  // Register Content (New)
  biography: string;
  emulationTargets: string[];

  // Signatures - Program
  tptName: string;
  tptSignType: 'DRAW' | 'UPLOAD';
  tptSignImage: string;
  
  teacherName: string;
  teacherSignType: 'DRAW' | 'UPLOAD';
  teacherSignImage: string;
  
  leaderName: string;
  leaderSignType: 'DRAW' | 'UPLOAD';
  leaderSignImage: string;

  // Signatures - Minutes
  chairmanSignType: 'DRAW' | 'UPLOAD';
  chairmanSignImage: string;
  secretarySignType: 'DRAW' | 'UPLOAD';
  secretarySignImage: string;
}

interface SavedDocument {
  id: string;
  title: string;
  type: 'CONGRESS_MINUTES';
  createdAt: string;
  updatedAt: string;
  data: CongressMinutesData;
}

// --- Helper Components ---

interface CollapsibleSectionProps {
  title: string;
  icon: React.ElementType;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  hasData?: boolean;
  gradient?: 'blue' | 'indigo' | 'rose' | 'emerald' | 'slate' | 'orange' | 'purple';
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ 
  title, 
  icon: Icon, 
  isOpen, 
  onToggle, 
  children, 
  hasData,
  gradient = 'blue' 
}) => {
  
  const getGradientClass = () => {
    switch(gradient) {
      case 'indigo': return 'from-indigo-600 to-violet-600 shadow-indigo-200';
      case 'rose': return 'from-rose-500 to-pink-600 shadow-rose-200';
      case 'emerald': return 'from-emerald-500 to-teal-600 shadow-emerald-200';
      case 'orange': return 'from-orange-500 to-amber-600 shadow-orange-200';
      case 'slate': return 'from-slate-700 to-slate-600 shadow-slate-200';
      case 'purple': return 'from-purple-600 to-fuchsia-600 shadow-purple-200';
      case 'blue': default: return 'from-blue-600 to-blue-500 shadow-blue-200';
    }
  };

  return (
    <div className={`rounded-xl transition-all duration-300 mb-4 overflow-hidden ${isOpen ? 'shadow-lg ring-1 ring-black/5' : 'shadow-sm border border-slate-200 bg-white hover:shadow-md'}`}>
      <button 
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-4 text-left transition-all duration-300 group ${
          isOpen 
            ? `bg-gradient-to-r ${getGradientClass()} text-white` 
            : 'bg-white text-slate-700 hover:bg-slate-50'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2.5 rounded-lg transition-all duration-300 ${
            isOpen 
              ? 'bg-white/20 text-white backdrop-blur-sm' 
              : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:shadow-sm group-hover:text-blue-600'
          }`}>
            <Icon size={20} />
          </div>
          <div>
             <span className={`font-bold text-base block ${isOpen ? 'text-white' : 'text-slate-800'}`}>{title}</span>
             {!isOpen && hasData && (
               <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold border border-emerald-100 flex items-center gap-1 w-fit mt-1">
                 <Check size={10}/> Đã nhập
               </span>
             )}
          </div>
        </div>
        <div className={`p-1.5 rounded-full transition-transform duration-300 ${
            isOpen ? 'bg-white/20 text-white rotate-180' : 'text-slate-400 group-hover:text-slate-600'
        }`}>
            <ChevronDown size={20}/>
        </div>
      </button>
      
      {isOpen && (
        <div className="p-6 bg-white animate-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </div>
  );
};

// --- Signature Pad Component ---
interface SignaturePadProps {
  label?: string;
  value: string; // base64 image
  onChange: (base64: string) => void;
  signType: 'DRAW' | 'UPLOAD';
  onTypeChange: (type: 'DRAW' | 'UPLOAD') => void;
}

const SignaturePad: React.FC<SignaturePadProps> = ({ label, value, onChange, signType, onTypeChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEmpty, setIsEmpty] = useState(!value);

  useEffect(() => {
    if (signType === 'DRAW') {
        const canvas = canvasRef.current;
        if (canvas && value) {
            const ctx = canvas.getContext('2d');
            if(ctx) {
                const img = new Image();
                img.onload = () => {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0);
                };
                img.src = value;
                setIsEmpty(false);
            }
        } else if (canvas && !value) {
            const ctx = canvas.getContext('2d');
            ctx?.clearRect(0, 0, canvas.width, canvas.height);
            setIsEmpty(true);
        }
    }
  }, [value, signType]);

  const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
     const canvas = canvasRef.current;
     if(!canvas) return {x:0, y:0};
     const rect = canvas.getBoundingClientRect();
     const clientX = ('touches' in e) ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
     const clientY = ('touches' in e) ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
     return {
         x: clientX - rect.left,
         y: clientY - rect.top
     };
  }

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsEmpty(false);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const {x, y} = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000';
    
    // Add mousemove/touchmove listener
    const moveHandler = (ev: MouseEvent | TouchEvent) => {
        // Just let the react onMouseMove handle it for simplicity or bind here
    };
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (e.buttons !== 1 && e.type !== 'touchmove') return;
    e.preventDefault(); // Prevent scrolling on touch
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const {x, y} = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      onChange(canvas.toDataURL());
    }
  };

  const clearSignature = () => {
    onChange('');
    setIsEmpty(true);
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-2">
           {label ? <label className="block text-[10px] font-bold text-slate-500 uppercase">{label}</label> : <div></div>}
           <div className="flex bg-slate-100 rounded p-0.5 gap-0.5">
               <button 
                  type="button"
                  onClick={() => onTypeChange('DRAW')}
                  className={`px-2 py-1 text-[10px] font-bold rounded transition-all ${signType === 'DRAW' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 <PenTool size={10} className="inline mr-1"/> Ký tay
               </button>
               <button 
                  type="button"
                  onClick={() => onTypeChange('UPLOAD')}
                  className={`px-2 py-1 text-[10px] font-bold rounded transition-all ${signType === 'UPLOAD' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 <Upload size={10} className="inline mr-1"/> Tải ảnh
               </button>
           </div>
      </div>

      {signType === 'DRAW' ? (
          <div className="relative">
              <div className="border-2 border-dashed border-slate-300 rounded-xl bg-white touch-none relative overflow-hidden cursor-crosshair hover:border-blue-300 transition-colors h-40 w-full">
                <canvas
                  ref={canvasRef}
                  width={400}
                  height={160}
                  className="w-full h-full block"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                />
                {isEmpty && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none opacity-40">
                    <PenTool className="text-slate-400 mb-1" size={24} />
                    <span className="text-xs font-bold text-slate-400 uppercase">Ký tên vào đây</span>
                  </div>
                )}
              </div>
              <button 
                  onClick={clearSignature}
                  className="absolute top-2 right-2 text-xs text-red-500 font-bold hover:bg-red-50 p-1 rounded transition-colors flex items-center gap-1"
                  type="button"
              >
                <RefreshCcw size={12} />
              </button>
          </div>
      ) : (
         <div className="border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 h-40 w-full flex flex-col items-center justify-center relative overflow-hidden hover:bg-slate-100 transition-colors">
            {value ? (
               <div className="relative w-full h-full flex items-center justify-center group p-2">
                  <img src={value} className="max-h-full max-w-full object-contain" alt="Signature" />
                  <button 
                    onClick={() => onChange('')}
                    className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-md text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                  >
                    <Trash2 size={14} />
                  </button>
               </div>
            ) : (
               <div className="text-center p-4">
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                  />
                  <Button variant="secondary" onClick={() => fileInputRef.current?.click()} className="mx-auto scale-90">
                     <Upload size={16} /> Chọn ảnh chữ ký
                  </Button>
                  <p className="text-[10px] text-slate-400 mt-2">Hỗ trợ PNG, JPG (Nền trong suốt)</p>
               </div>
            )}
         </div>
      )}
    </div>
  );
};

// --- Main Component ---

export const DocumentsView: React.FC<DocumentsViewProps> = ({ generalInfo }) => {
  const [viewMode, setViewMode] = useState<'LIST' | 'EDITOR' | 'PREVIEW'>('LIST');
  
  // Mock Saved Documents
  const [documents, setDocuments] = useState<SavedDocument[]>([
    {
      id: '1',
      title: 'Chương trình Công tác Đội 5A',
      type: 'CONGRESS_MINUTES',
      createdAt: '2025-10-20',
      updatedAt: '2025-10-21',
      data: {
         docType: 'PROGRAM',
         district: generalInfo.district || 'Quận 1',
         school: generalInfo.schoolName || 'Tiểu học Kim Đồng',
         teamName: generalInfo.teamName || 'Liên đội Kim Đồng',
         className: '5A',
         day: 20, month: 10, year: 2025,
         schoolYear: generalInfo.year || '2025 - 2026',
         guestDelegates: 'Giáo viên chủ nhiệm, TPT Đội',
         totalMembers: 35,
         absentees: [],
         commander: 'Nguyễn Văn An', chairman: 'Trần Thị Bích', secretary: 'Lê Hoàng Nam', reporter: 'Phạm Thu Hà', resolutionReader: 'Hoàng Đức',
         targetConductTotal: 35, targetConductGood: 30, targetConductFair: 5, targetConductAvg: 0, targetConductWeak: 0,
         targetAcademicTotal: 35, targetAcademicGood: 15, targetAcademicFair: 15, targetAcademicAvg: 5, targetAcademicWeak: 0,
         committeeMembers: ['Nguyễn Văn An', 'Trần Thị Bích', 'Lê Hoàng Nam'],
         higherDelegates: ['Nguyễn Văn An', 'Trần Thị Bích'],
         delegateOpinion: 'Thống nhất với các chỉ tiêu đề ra.',
         teacherOpinion: 'Động viên và chỉ đạo Đại hội.',
         themeText: DEFAULT_THEME,
         monthlyThemes: DEFAULT_MONTHLY_THEMES,
         programs: DEFAULT_PROGRAMS,
         biography: generalInfo.biography || '',
         emulationTargets: DEFAULT_EMULATION_TARGETS,
         tptName: 'Nguyễn Thị Lan', tptSignType: 'DRAW', tptSignImage: '',
         teacherName: 'Ngô Phương Lan', teacherSignType: 'DRAW', teacherSignImage: '',
         leaderName: 'Nguyễn Văn An', leaderSignType: 'DRAW', leaderSignImage: '',
         chairmanSignType: 'DRAW', chairmanSignImage: '',
         secretarySignType: 'DRAW', secretarySignImage: ''
      }
    }
  ]);

  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  
  // Form Data State
  const [formData, setFormData] = useState<CongressMinutesData>({
    docType: 'REGISTER',
    district: generalInfo.district || '',
    school: generalInfo.schoolName || '',
    teamName: generalInfo.teamName || '',
    className: '',
    day: new Date().getDate(),
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    schoolYear: generalInfo.year || '2025 - 2026',
    guestDelegates: 'Giáo viên chủ nhiệm, TPT Đội',
    totalMembers: 35,
    absentees: [],
    commander: '', chairman: '', secretary: '', reporter: '', resolutionReader: '',
    targetConductTotal: 35, targetConductGood: 0, targetConductFair: 0, targetConductAvg: 0, targetConductWeak: 0,
    targetAcademicTotal: 35, targetAcademicGood: 0, targetAcademicFair: 0, targetAcademicAvg: 0, targetAcademicWeak: 0,
    committeeMembers: ['', '', '', '', ''],
    higherDelegates: ['', '', ''],
    delegateOpinion: 'Thống nhất với các chỉ tiêu đề ra.',
    teacherOpinion: 'Động viên và chỉ đạo Đại hội.',
    themeText: DEFAULT_THEME,
    monthlyThemes: DEFAULT_MONTHLY_THEMES,
    programs: DEFAULT_PROGRAMS,
    biography: generalInfo.biography || '',
    emulationTargets: DEFAULT_EMULATION_TARGETS,
    tptName: '', tptSignType: 'DRAW', tptSignImage: '',
    teacherName: '', teacherSignType: 'DRAW', teacherSignImage: '',
    leaderName: '', leaderSignType: 'DRAW', leaderSignImage: '',
    chairmanSignType: 'DRAW', chairmanSignImage: '',
    secretarySignType: 'DRAW', secretarySignImage: ''
  });

  // Absentee Input State
  const [newAbsenteeName, setNewAbsenteeName] = useState('');
  const [newAbsenteeReason, setNewAbsenteeReason] = useState('');
  const [newAbsenteeHasReason, setNewAbsenteeHasReason] = useState(true);

  // Accordion State: null means all collapsed by default
  const [openSection, setOpenSection] = useState<string | null>(null);

  // --- Handlers ---

  const handleCreateNew = () => {
    setEditingDocId(null);
    setFormData({
        docType: 'REGISTER',
        district: generalInfo.district || '',
        school: generalInfo.schoolName || '',
        teamName: generalInfo.teamName || '',
        className: '',
        day: new Date().getDate(),
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        schoolYear: generalInfo.year || '2025 - 2026',
        guestDelegates: 'Giáo viên chủ nhiệm, TPT Đội',
        totalMembers: 35,
        absentees: [],
        commander: '', chairman: '', secretary: '', reporter: '', resolutionReader: '',
        targetConductTotal: 35, targetConductGood: 0, targetConductFair: 0, targetConductAvg: 0, targetConductWeak: 0,
        targetAcademicTotal: 35, targetAcademicGood: 0, targetAcademicFair: 0, targetAcademicAvg: 0, targetAcademicWeak: 0,
        committeeMembers: ['', '', '', '', ''],
        higherDelegates: ['', '', ''],
        delegateOpinion: 'Thống nhất với các chỉ tiêu đề ra.',
        teacherOpinion: 'Động viên và chỉ đạo Đại hội.',
        themeText: DEFAULT_THEME,
        monthlyThemes: DEFAULT_MONTHLY_THEMES,
        programs: DEFAULT_PROGRAMS,
        biography: generalInfo.biography || '',
        emulationTargets: DEFAULT_EMULATION_TARGETS,
        tptName: '', tptSignType: 'DRAW', tptSignImage: '',
        teacherName: '', teacherSignType: 'DRAW', teacherSignImage: '',
        leaderName: '', leaderSignType: 'DRAW', leaderSignImage: '',
        chairmanSignType: 'DRAW', chairmanSignImage: '',
        secretarySignType: 'DRAW', secretarySignImage: ''
    });
    setOpenSection('REGISTER_CONTENT');
    setViewMode('EDITOR');
  };

  const handleEdit = (doc: SavedDocument) => {
    setEditingDocId(doc.id);
    setFormData(doc.data);
    setOpenSection(null); // Start collapsed
    setViewMode('EDITOR');
  };

  const handleDelete = (id: string) => {
    if(confirm('Bạn có chắc chắn muốn xóa văn bản này?')) {
      setDocuments(prev => prev.filter(d => d.id !== id));
    }
  };

  const handleSave = () => {
    let prefix = 'Văn bản';
    if (formData.docType === 'PROGRAM') prefix = 'Chương trình CT Đội';
    else if (formData.docType === 'MINUTES') prefix = 'Biên bản Đại hội';
    else if (formData.docType === 'REGISTER') prefix = 'Đăng ký Thi đua';
    
    const title = formData.className 
        ? `${prefix} Chi đội ${formData.className}`
        : `${prefix} (Nháp)`;
        
    if (editingDocId) {
      setDocuments(prev => prev.map(d => d.id === editingDocId ? { 
          ...d, 
          title, 
          data: formData,
          updatedAt: new Date().toISOString().split('T')[0]
      } : d));
    } else {
      const newDoc: SavedDocument = {
        id: Date.now().toString(),
        title,
        type: 'CONGRESS_MINUTES',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        data: formData
      };
      setDocuments(prev => [newDoc, ...prev]);
    }
    setViewMode('LIST');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (index: number, value: string, arrayName: 'committeeMembers' | 'higherDelegates' | 'emulationTargets') => {
    const newArray = [...formData[arrayName]];
    newArray[index] = value;
    setFormData(prev => ({ ...prev, [arrayName]: newArray }));
  };

  const handleAddEmulationTarget = () => {
    setFormData(prev => ({...prev, emulationTargets: [...prev.emulationTargets, '']}));
  };
  
  const handleRemoveEmulationTarget = (index: number) => {
    setFormData(prev => ({...prev, emulationTargets: prev.emulationTargets.filter((_, i) => i !== index)}));
  };

  // Programs Handlers
  const handleAddProgram = () => {
    setFormData(prev => ({
      ...prev,
      programs: [...prev.programs, { id: Date.now().toString(), name: '', content: '' }]
    }));
  };

  const handleRemoveProgram = (id: string) => {
    setFormData(prev => ({
      ...prev,
      programs: prev.programs.filter(p => p.id !== id)
    }));
  };

  const handleProgramChange = (id: string, field: 'name' | 'content', value: string) => {
    setFormData(prev => ({
      ...prev,
      programs: prev.programs.map(p => p.id === id ? { ...p, [field]: value } : p)
    }));
  };


  const handleAddAbsentee = () => {
    if (!newAbsenteeName.trim()) return;
    setFormData(prev => ({
        ...prev,
        absentees: [
            ...prev.absentees,
            {
                id: Date.now().toString(),
                name: newAbsenteeName,
                reason: newAbsenteeReason,
                hasReason: newAbsenteeHasReason
            }
        ]
    }));
    setNewAbsenteeName('');
    setNewAbsenteeReason('');
    setNewAbsenteeHasReason(true);
  };

  const handleRemoveAbsentee = (id: string) => {
    setFormData(prev => ({
        ...prev,
        absentees: prev.absentees.filter(a => a.id !== id)
    }));
  };

  const toggleSection = (section: string) => {
    setOpenSection(prev => prev === section ? null : section);
  };

  // --- Preview Generator Logic ---

  const getCommonData = () => {
      const {
        totalMembers, absentees,
      } = formData;

      const absentCount = absentees.length;
      const presentCount = totalMembers - absentCount;
      const excusedAbsentees = absentees.filter(a => a.hasReason);
      const unexcusedAbsentees = absentees.filter(a => !a.hasReason);
      
      const excusedText = excusedAbsentees.length > 0 
          ? `Có phép: ${excusedAbsentees.length} (${excusedAbsentees.map(a => `${a.name}${a.reason ? `: ${a.reason}` : ''}`).join(', ')})` 
          : '';
      const unexcusedText = unexcusedAbsentees.length > 0 
          ? `Không phép: ${unexcusedAbsentees.length} (${unexcusedAbsentees.map(a => a.name).join(', ')})` 
          : '';
          
      const absentDetail = absentCount > 0 
          ? `(Vắng: ${absentCount}. ${[excusedText, unexcusedText].filter(Boolean).join('; ')})` 
          : '(Vắng: 0)';

      return {
          ...formData,
          presentCount,
          absentDetail,
      };
  };

  const generatePreviewContent = () => {
    const data = getCommonData();
    const {
      district, school, teamName, className, day, month, year, schoolYear,
      guestDelegates, totalMembers, presentCount, absentDetail,
      commander, chairman, secretary, reporter, resolutionReader,
      committeeMembers, higherDelegates,
      delegateOpinion, teacherOpinion,
      tptName, teacherName, leaderName,
      tptSignImage, teacherSignImage, leaderSignImage,
      chairmanSignImage, secretarySignImage,
      docType, themeText, monthlyThemes, programs,
      targetConductTotal, targetConductGood, targetConductFair, targetConductAvg, targetConductWeak,
      targetAcademicTotal, targetAcademicGood, targetAcademicFair, targetAcademicAvg, targetAcademicWeak,
      biography, emulationTargets
    } = data;

    // Render Header - Common for both
    const renderHeader = () => (
        <div className="flex justify-between items-start mb-8 gap-4">
           {/* Left: Org */}
           <div className="text-center font-bold w-5/12">
              <p className="uppercase text-[11pt] md:text-[12pt]">HỘI ĐỒNG ĐỘI {district.toUpperCase()}</p>
              <p className="uppercase text-[11pt] md:text-[12pt]">LIÊN ĐỘI {school.toUpperCase()}</p>
              <div className="w-1/3 h-[1px] bg-black mx-auto my-1"></div>
              <p className="font-normal italic text-[11pt]">Số: ... /BB-LĐ</p>
           </div>
           
           {/* Right: National */}
           <div className="text-center font-bold w-6/12">
              <p className="uppercase text-[11pt] md:text-[12pt]">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
              <p className="font-bold text-[12pt] md:text-[13pt]">Độc lập - Tự do - Hạnh phúc</p>
              <div className="w-1/2 h-[1px] bg-black mx-auto my-1"></div>
              <p className="italic font-normal text-[11pt] mt-1">{district}, ngày {day} tháng {month} năm {year}</p>
           </div>
        </div>
    );

    // Render Signatures - For Program (3 columns)
    const renderProgramSignatures = () => (
       <div className="grid grid-cols-3 gap-2 mt-12 text-center break-inside-avoid">
             {/* TPT */}
             <div>
                <p className="font-bold uppercase text-[13pt]">TỔNG PHỤ TRÁCH</p>
                <div className="h-28 flex items-center justify-center my-2">
                   {tptSignImage ? (
                      <img src={tptSignImage} className="max-h-full max-w-full object-contain" alt="Ký tên" />
                   ) : (
                      <p className="italic font-normal text-xs opacity-50">(Ký và ghi rõ họ tên)</p>
                   )}
                </div>
                <p className="font-bold">{tptName}</p>
             </div>
             
             {/* Teacher */}
             <div>
                <p className="font-bold uppercase text-[13pt]">PHỤ TRÁCH CHI ĐỘI</p>
                 <div className="h-28 flex items-center justify-center my-2">
                   {teacherSignImage ? (
                      <img src={teacherSignImage} className="max-h-full max-w-full object-contain" alt="Ký tên" />
                   ) : (
                      <p className="italic font-normal text-xs opacity-50">(Ký và ghi rõ họ tên)</p>
                   )}
                 </div>
                <p className="font-bold">{teacherName}</p>
             </div>
             
             {/* Leader */}
             <div>
                <p className="font-bold uppercase text-[13pt]">TM.BCH CHI ĐỘI</p>
                <p className="font-bold">Chi đội trưởng</p>
                 <div className="h-24 flex items-center justify-center my-2">
                   {leaderSignImage ? (
                      <img src={leaderSignImage} className="max-h-full max-w-full object-contain" alt="Ký tên" />
                   ) : (
                      <p className="italic font-normal text-xs opacity-50">(Ký và ghi rõ họ tên)</p>
                   )}
                </div>
                <p className="font-bold">{leaderName}</p>
             </div>
        </div>
    );

    // Render Signatures - For Minutes (2 columns: TPT + Secretary)
    const renderMinutesSignatures = () => (
        <div className="grid grid-cols-2 gap-8 mt-12 text-center break-inside-avoid">
             {/* TPT (Replaces Chairman) */}
             <div>
                 <p className="font-bold uppercase text-[13pt]">TỔNG PHỤ TRÁCH ĐỘI</p>
                 <div className="h-28 flex items-center justify-center my-2">
                    {tptSignImage ? (
                        <img src={tptSignImage} className="max-h-full max-w-full object-contain" alt="Ký tên" />
                    ) : (
                        <p className="italic font-normal text-xs opacity-50">(Ký và ghi rõ họ tên)</p>
                    )}
                 </div>
                 <p className="font-bold">{tptName}</p>
             </div>
             
             {/* Secretary */}
             <div>
                 <p className="font-bold uppercase text-[13pt]">THƯ KÝ ĐẠI HỘI</p>
                 <div className="h-28 flex items-center justify-center my-2">
                    {secretarySignImage ? (
                        <img src={secretarySignImage} className="max-h-full max-w-full object-contain" alt="Ký tên" />
                    ) : (
                        <p className="italic font-normal text-xs opacity-50">(Ký tên)</p>
                    )}
                 </div>
                 <p className="font-bold">{secretary}</p>
             </div>
        </div>
    );

    // Helper for tables
    const renderConductTable = () => (
        <div className="mt-2 pl-2 mb-4 break-inside-avoid">
           <p className="font-bold mb-2">Chỉ tiêu về Hạnh kiểm:</p>
           <table className="w-full border-collapse border border-black text-center text-[12pt]">
              <thead>
                 <tr>
                    <th className="border border-black p-1">SS</th>
                    <th className="border border-black p-1">Tốt</th>
                    <th className="border border-black p-1">%</th>
                    <th className="border border-black p-1">Khá</th>
                    <th className="border border-black p-1">%</th>
                    <th className="border border-black p-1">TB</th>
                    <th className="border border-black p-1">%</th>
                    <th className="border border-black p-1">Yếu</th>
                    <th className="border border-black p-1">%</th>
                    <th className="border border-black p-1">Ghi chú</th>
                 </tr>
              </thead>
              <tbody>
                 <tr>
                    <td className="border border-black p-1">{targetConductTotal}</td>
                    <td className="border border-black p-1">{targetConductGood}</td>
                    <td className="border border-black p-1">{targetConductTotal ? ((targetConductGood/targetConductTotal)*100).toFixed(1) : 0}</td>
                    <td className="border border-black p-1">{targetConductFair}</td>
                    <td className="border border-black p-1">{targetConductTotal ? ((targetConductFair/targetConductTotal)*100).toFixed(1) : 0}</td>
                    <td className="border border-black p-1">{targetConductAvg}</td>
                    <td className="border border-black p-1">{targetConductTotal ? ((targetConductAvg/targetConductTotal)*100).toFixed(1) : 0}</td>
                    <td className="border border-black p-1">{targetConductWeak}</td>
                    <td className="border border-black p-1">{targetConductTotal ? ((targetConductWeak/targetConductTotal)*100).toFixed(1) : 0}</td>
                    <td className="border border-black p-1"></td>
                 </tr>
              </tbody>
           </table>
        </div>
    );

    const renderAcademicTable = () => (
        <div className="mt-2 pl-2 mb-4 break-inside-avoid">
           <p className="font-bold mb-2">Chỉ tiêu học lực:</p>
           <table className="w-full border-collapse border border-black text-center text-[12pt]">
              <thead>
                 <tr>
                    <th className="border border-black p-1">SS</th>
                    <th className="border border-black p-1">Giỏi</th>
                    <th className="border border-black p-1">%</th>
                    <th className="border border-black p-1">Khá</th>
                    <th className="border border-black p-1">%</th>
                    <th className="border border-black p-1">TB</th>
                    <th className="border border-black p-1">%</th>
                    <th className="border border-black p-1">Yếu</th>
                    <th className="border border-black p-1">%</th>
                    <th className="border border-black p-1">Ghi chú</th>
                 </tr>
              </thead>
              <tbody>
                 <tr>
                    <td className="border border-black p-1">{targetAcademicTotal}</td>
                    <td className="border border-black p-1">{targetAcademicGood}</td>
                    <td className="border border-black p-1">{targetAcademicTotal ? ((targetAcademicGood/targetAcademicTotal)*100).toFixed(1) : 0}</td>
                    <td className="border border-black p-1">{targetAcademicFair}</td>
                    <td className="border border-black p-1">{targetAcademicTotal ? ((targetAcademicFair/targetAcademicTotal)*100).toFixed(1) : 0}</td>
                    <td className="border border-black p-1">{targetAcademicAvg}</td>
                    <td className="border border-black p-1">{targetAcademicTotal ? ((targetAcademicAvg/targetAcademicTotal)*100).toFixed(1) : 0}</td>
                    <td className="border border-black p-1">{targetAcademicWeak}</td>
                    <td className="border border-black p-1">{targetAcademicTotal ? ((targetAcademicWeak/targetAcademicTotal)*100).toFixed(1) : 0}</td>
                    <td className="border border-black p-1"></td>
                 </tr>
              </tbody>
           </table>
        </div>
    );

    // --- REGISTER LAYOUT (NEW) ---
    if (docType === 'REGISTER') {
      return (
        <div style={{ fontFamily: '"Times New Roman", Times, serif' }} className="text-black leading-relaxed text-[13pt] md:text-[14pt] max-w-[210mm] mx-auto">
            {/* Page 1: Biography & Cover */}
            <div className="text-center mb-12">
               <p className="italic text-[12pt] mb-4">(BÌA SỐ)</p>
               <h2 className="font-bold uppercase text-[15pt]">TIÊU CHUẨN</h2>
               <h2 className="font-bold uppercase text-[15pt]">DANH HIỆU CHI ĐỘI MẠNH</h2>
               <p className="text-[13pt] mt-2">...</p>
               
               <h2 className="font-bold uppercase text-[15pt] mt-6 text-blue-900">TIỂU SỬ ANH HÙNG, DANH NHÂN</h2>
               <h2 className="font-bold uppercase text-[14pt] text-blue-900">HOẶC LỊCH SỬ ĐỊA DANH CHI ĐỘI MANG TÊN</h2>
               
               <h2 className="font-bold uppercase text-[16pt] mt-6 text-orange-700">TIỂU SỬ {teamName.replace('Liên đội ', '')}</h2>
            </div>
            
            <div className="whitespace-pre-line text-justify text-[13pt] border border-orange-200 p-8 bg-orange-50/20 rounded-xl min-h-[300px]">
               {biography || <span className="text-slate-400 italic text-center block mt-20">Chưa có thông tin tiểu sử. Vui lòng nhập ở phần thông tin chung.</span>}
            </div>
            
            <div className="break-before-page mt-12 pt-12 border-t-4 border-double border-slate-300"></div>

            {/* Page 2: Emulation Targets */}
            <div className="text-center font-bold mb-8 mt-8">
               <h1 className="text-[16pt] md:text-[18pt] uppercase text-blue-900">NỘI DUNG ĐĂNG KÝ THI ĐUA CẤP CHI ĐỘI</h1>
               <h2 className="text-[14pt] font-bold mt-2">Năm học {schoolYear}</h2>
            </div>

            <div className="space-y-3 text-justify text-[13pt]">
               {emulationTargets.map((target, index) => (
                 <p key={index} className="pl-2">{target}</p>
               ))}
            </div>

            {/* Register Signatures */}
            <div className="grid grid-cols-2 gap-8 mt-12 text-center break-inside-avoid">
                 {/* TPT */}
                 <div>
                     <p className="font-bold uppercase text-[13pt] text-slate-800">TỔNG PHỤ TRÁCH ĐỘI</p>
                     <div className="h-28 flex items-center justify-center my-2">
                        {tptSignImage ? (
                            <img src={tptSignImage} className="max-h-full max-w-full object-contain" alt="Ký tên" />
                        ) : (
                            <p className="italic font-normal text-xs opacity-50">(Ký tên)</p>
                        )}
                     </div>
                     <p className="font-bold">{tptName}</p>
                 </div>
                 
                 {/* Teacher */}
                 <div>
                     <p className="font-bold uppercase text-[13pt] text-slate-800">PHỤ TRÁCH CHI ĐỘI</p>
                     <div className="h-28 flex items-center justify-center my-2">
                        {teacherSignImage ? (
                            <img src={teacherSignImage} className="max-h-full max-w-full object-contain" alt="Ký tên" />
                        ) : (
                            <p className="italic font-normal text-xs opacity-50">(Ký tên)</p>
                        )}
                     </div>
                     <p className="font-bold">{teacherName}</p>
                 </div>
            </div>
        </div>
      );
    }

    // --- PROGRAM LAYOUT ---
    if (docType === 'PROGRAM') {
      return (
         <div 
          style={{ fontFamily: '"Times New Roman", Times, serif' }} 
          className="text-black leading-relaxed text-[13pt] md:text-[14pt] max-w-[210mm] mx-auto"
        >
            {/* Header */}
            <div className="text-center font-bold mb-8">
               <h1 className="text-[16pt] md:text-[18pt] uppercase">CHƯƠNG TRÌNH CÔNG TÁC ĐỘI VÀ PHONG TRÀO THIẾU NHI</h1>
               <h2 className="text-[14pt] uppercase mt-2">NĂM HỌC {schoolYear}</h2>
            </div>

            {/* I. Theme */}
            <div className="mb-6">
               <h3 className="font-bold uppercase text-[13pt]">I. CHỦ ĐỀ NĂM HỌC</h3>
               <div className="text-center font-bold text-[14pt] mt-4 italic whitespace-pre-line">
                  {themeText}
               </div>
            </div>

            {/* II. Monthly Themes */}
            <div className="mb-6">
               <h3 className="font-bold uppercase text-[13pt]">II. CHỦ ĐIỂM THÁNG CỦA ĐỘI</h3>
               <div className="pl-8 mt-2 whitespace-pre-line text-[13pt]">
                  {monthlyThemes}
               </div>
            </div>

            {/* III. Content */}
            <div>
               <h3 className="font-bold uppercase text-[13pt] mb-4">III. NỘI DUNG CHƯƠNG TRÌNH</h3>
               
               {/* Dynamic Programs */}
               {programs.map((prog, index) => (
                 <div key={prog.id} className="mb-6">
                    <h4 className="font-bold text-[13pt] mb-2">{index + 1}. {prog.name}</h4>
                    <div className="text-justify whitespace-pre-line pl-2">{prog.content}</div>
                    
                    {/* Automatically append tables after specific indices (legacy support) */}
                    {index === 0 && renderConductTable()}
                    {index === 1 && renderAcademicTable()}
                 </div>
               ))}

               <p className="italic text-justify mt-6">
                  Trên đây là chương trình công tác đội và phong trào thiếu nhi năm học {schoolYear}.
               </p>
            </div>

            {/* Signatures */}
            {renderProgramSignatures()}
         </div>
      );
    }

    // --- MINUTES LAYOUT (Existing) ---
    return (
      <div 
        style={{ fontFamily: '"Times New Roman", Times, serif' }} 
        className="text-black leading-relaxed text-[13pt] md:text-[14pt] max-w-[210mm] mx-auto"
      >
        {renderHeader()}

        {/* Title */}
        <div className="text-center mb-8">
            <h1 className="text-[16pt] md:text-[18pt] font-bold uppercase mb-1">BIÊN BẢN ĐẠI HỘI CHI ĐỘI</h1>
            <p className="font-bold text-[13pt]">Năm học: {schoolYear}</p>
            <p className="font-bold mt-1">Chi đội: {className}</p>
        </div>

        {/* Body Content - Justified and Indented */}
        <div className="space-y-3 text-justify">
            <p className="indent-8">
              Hôm nay, vào lúc ... giờ ... phút, ngày {day} tháng {month} năm {year} tại {school}.
            </p>
            <p className="indent-8">
              Chúng tôi tiến hành Đại hội Chi đội TNTP Hồ Chí Minh Chi đội <b>{className}</b>.
            </p>

            <p className="font-bold mt-4 uppercase text-[13pt]">I. THÀNH PHẦN THAM DỰ:</p>
            <div className="pl-4">
              <p className="indent-8">
                - <span className="font-bold">Đại biểu mời:</span> {guestDelegates}.
              </p>
              <p className="indent-8">
                - <span className="font-bold">Đại biểu chính thức:</span> Có mặt {presentCount} đội viên / Tổng số {totalMembers} đội viên.
              </p>
              <p className="indent-8 italic">
                 {absentDetail}
              </p>
            </div>

            <p className="font-bold mt-4 uppercase text-[13pt]">II. NỘI DUNG ĐẠI HỘI:</p>
            
            <div className="space-y-4">
                <p className="indent-8">
                   <b>1.</b> Bạn <b>{commander}</b> điều khiển thực hiện nghi lễ Đại hội: Chào cờ, hát Quốc ca, Đội ca, hô đáp khẩu hiệu Đội.
                </p>

                <p className="indent-8">
                   <b>2.</b> Bạn <b>{chairman}</b> tuyên bố lý do, giới thiệu đại biểu, Chủ tịch đoàn, thư ký đại hội. Phát biểu khai mạc Đại hội.
                </p>
                <div className="pl-12">
                   <p>- Chủ tịch đoàn Đại hội: <b>{chairman}</b></p>
                   <p>- Thư ký đại hội: <b>{secretary}</b></p>
                </div>

                <p className="indent-8">
                   <b>3.</b> Bạn <b>{reporter}</b> thay mặt Chủ tịch đoàn thông qua báo cáo tổng kết năm học cũ và Chương trình công tác đội năm học {schoolYear}.
                </p>

                <p className="indent-8">
                   <b>4.</b> Thảo luận, góp ý các chỉ tiêu phương hướng công tác Đội và phong trào thiếu nhi năm học {schoolYear}.
                </p>

                <p className="indent-8">
                   <b>5.</b> Biểu quyết và đăng ký các chỉ tiêu, danh hiệu thi đua (100% biểu quyết thống nhất).
                </p>

                <p className="indent-8">
                   <b>6.</b> Phát biểu của đại biểu hoặc phụ trách Chi đội:
                </p>
                <div className="pl-12 mb-2">
                   <p>- Ý kiến phát biểu đại biểu: {delegateOpinion}</p>
                   <p>- Ý kiến phát biểu của Phụ trách Chi đội ({teacherName}): {teacherOpinion}</p>
                </div>

                <p className="indent-8">
                   <b>7.</b> Bầu Ban Chỉ Huy (BCH) Chi đội mới:
                </p>
                <div className="pl-12 space-y-1">
                   <p>- Chủ tịch Đoàn giới thiệu cơ cấu, tiêu chuẩn BCH chi đội năm học mới.</p>
                   <p>- Ứng cử, đề cử và bầu Ban kiểm phiếu.</p>
                   <p>- Công bố kết quả bầu cử BCH Chi đội năm học {schoolYear} gồm các bạn:</p>
                   <ol className="list-decimal list-inside pl-4 font-bold">
                      {committeeMembers.filter(m => m).map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                   </ol>
                   <p>- Mời BCH Chi đội mới ra mắt và Chi đội trưởng phát biểu nhận nhiệm vụ.</p>
                </div>

                <p className="indent-8">
                   <b>8.</b> Bầu đại biểu dự Đại hội Liên đội:
                </p>
                <div className="pl-12">
                    <p>- Danh sách đại biểu được bầu đi dự Đại hội Liên đội gồm:</p>
                    <ol className="list-decimal list-inside pl-4 font-bold">
                      {higherDelegates.filter(m => m).map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ol>
                </div>

                <p className="indent-8">
                   <b>9.</b> Bạn <b>{resolutionReader}</b> lên thông qua nghị quyết của Đại hội. Đại hội biểu quyết thống nhất 100%.
                </p>

                <p className="indent-8">
                   <b>10.</b> Bế mạc Đại hội.
                </p>
                <p className="indent-8">
                   Đại hội đã kết thúc tốt đẹp vào lúc ... giờ ... phút cùng ngày.
                </p>
            </div>
        </div>

        {/* Signatures - Specific to Minutes */}
        {renderMinutesSignatures()}
      </div>
    );
  };

  // --- RENDER: LIST VIEW ---
  if (viewMode === 'LIST') {
    return (
      <div className="space-y-6 animate-in fade-in duration-300">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div>
             <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                   <FileText size={24} />
                </div>
                Văn bản & Biểu mẫu
             </h2>
             <p className="text-slate-500 mt-1 ml-12">Quản lý và soạn thảo tự động các biên bản, báo cáo của Liên đội</p>
          </div>
          <Button onClick={handleCreateNew} variant="primary" className="shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all px-6 py-3">
            <Plus size={20} /> Soạn thảo mới
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map(doc => (
             <div key={doc.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                <div className="p-6 flex-1">
                   <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-slate-50 text-slate-600 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                         <FileText size={24} />
                      </div>
                      <div className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide transition-colors ${doc.data.docType === 'PROGRAM' ? 'bg-orange-100 text-orange-700' : doc.data.docType === 'REGISTER' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                        {doc.data.docType === 'PROGRAM' ? 'Chương trình' : doc.data.docType === 'REGISTER' ? 'Đăng ký Thi đua' : 'Biên bản'}
                      </div>
                   </div>
                   <h3 className="font-bold text-slate-800 text-lg mb-2 line-clamp-2 h-14 group-hover:text-blue-700 transition-colors">{doc.title}</h3>
                   <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
                      <span className="flex items-center gap-1"><Calendar size={12}/> {new Date(doc.updatedAt).toLocaleDateString('vi-VN')}</span>
                      <span className="flex items-center gap-1"><Edit size={12}/> {Object.values(doc.data).filter(Boolean).length} mục</span>
                   </div>
                </div>
                <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
                   <button onClick={() => handleEdit(doc)} className="text-sm font-bold text-slate-600 hover:text-blue-600 flex items-center gap-1 transition-colors">
                      Chỉnh sửa <ArrowLeft size={14} className="rotate-180"/>
                   </button>
                   <button onClick={() => handleDelete(doc.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all">
                      <Trash2 size={16} />
                   </button>
                </div>
             </div>
          ))}
        </div>
      </div>
    );
  }

  // --- RENDER: PREVIEW VIEW ---
  if (viewMode === 'PREVIEW') {
    return (
       <div className="bg-slate-100 min-h-screen flex flex-col animate-in zoom-in-95 duration-200">
          {/* Toolbar */}
          <div className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 flex justify-between items-center shadow-sm">
             <div className="flex items-center gap-4">
                <Button variant="secondary" onClick={() => setViewMode('EDITOR')}>
                   <ArrowLeft size={18}/> Quay lại
                </Button>
                <h2 className="font-bold text-slate-800">Xem trước văn bản</h2>
             </div>
             <div className="flex gap-3">
                <Button variant="primary" onClick={() => window.print()}>
                   <Printer size={18}/> In ấn / Xuất PDF
                </Button>
             </div>
          </div>

          {/* Paper Preview Container */}
          <div className="flex-1 overflow-y-auto p-8 flex justify-center print:p-0">
             <div className="bg-white shadow-2xl w-full max-w-[210mm] min-h-[297mm] p-[20mm] mx-auto print:shadow-none print:w-full print:block">
                {generatePreviewContent()}
             </div>
          </div>
          
          <style>{`
            @media print {
              body * {
                visibility: hidden;
              }
              .bg-white.shadow-2xl, .bg-white.shadow-2xl * {
                visibility: visible;
              }
              .bg-white.shadow-2xl {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                margin: 0;
                padding: 20mm;
                box-shadow: none;
              }
              .break-before-page {
                page-break-before: always;
              }
            }
          `}</style>
       </div>
    );
  }

  // --- RENDER: EDITOR VIEW ---
  return (
     <div className="max-w-4xl mx-auto pb-20 animate-in zoom-in-95 duration-200">
        {/* Editor Header */}
        <div className="flex flex-col gap-4 mb-8 sticky top-0 bg-slate-50/95 backdrop-blur-md z-30 py-4 border-b border-slate-200/60">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                  <button onClick={() => setViewMode('LIST')} className="p-2.5 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-500 shadow-sm transition-all hover:-translate-x-1">
                    <ArrowLeft size={20}/>
                  </button>
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">{editingDocId ? 'Chỉnh sửa văn bản' : 'Soạn thảo mới'}</h2>
                  </div>
              </div>
              <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setViewMode('PREVIEW')} className="shadow-sm border border-slate-200 bg-white text-slate-700 hover:bg-slate-50">
                    <Eye size={18}/> <span className="hidden sm:inline">Xem trước</span>
                  </Button>
                  <Button variant="primary" onClick={handleSave} className="shadow-blue-200">
                    <Save size={18}/> <span className="hidden sm:inline">Lưu & Hoàn tất</span>
                  </Button>
              </div>
           </div>

           {/* Document Type Selector */}
           <div className="flex p-1 bg-slate-200/50 rounded-xl">
              <button 
                onClick={() => setFormData(prev => ({...prev, docType: 'REGISTER'}))}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${formData.docType === 'REGISTER' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                 <Award size={16}/> 1. Đăng ký Thi đua
              </button>
              <button 
                onClick={() => setFormData(prev => ({...prev, docType: 'PROGRAM'}))}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${formData.docType === 'PROGRAM' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                 <Layout size={16}/> 2. Chương trình CT Đội
              </button>
              <button 
                onClick={() => setFormData(prev => ({...prev, docType: 'MINUTES'}))}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${formData.docType === 'MINUTES' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                 <FileText size={16}/> 3. Biên bản Đại hội
              </button>
           </div>

           {/* Global Inputs (Class Name & School Year) - Always Visible */}
           <div className="flex gap-4 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Chi đội / Lớp</label>
                  <select
                      name="className"
                      value={formData.className}
                      onChange={handleInputChange}
                      className="w-full bg-transparent font-bold text-slate-800 outline-none text-sm"
                  >
                      <option value="">Chọn Chi đội</option>
                      {AVAILABLE_CLASSES.map(cls => <option key={cls} value={cls}>{cls}</option>)}
                  </select>
              </div>
              <div className="w-px bg-slate-200"></div>
              <div className="flex-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Năm học</label>
                  <input 
                     name="schoolYear"
                     value={formData.schoolYear}
                     onChange={handleInputChange}
                     className="w-full bg-transparent font-bold text-slate-800 outline-none text-sm"
                  />
              </div>
           </div>
        </div>

        <div className="space-y-2">
           {/* Section 1: General Info (Only for MINUTES) */}
           {formData.docType === 'MINUTES' && (
             <CollapsibleSection 
                title="1. Thông tin tổ chức Đại hội" 
                icon={Calendar} 
                isOpen={openSection === 'INFO'} 
                onToggle={() => toggleSection('INFO')}
                hasData={!!formData.totalMembers}
                gradient="blue"
             >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Ngày tổ chức</label>
                       <input 
                          type="date" 
                          value={`${formData.year}-${String(formData.month).padStart(2, '0')}-${String(formData.day).padStart(2, '0')}`}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val) {
                                const [y, m, d] = val.split('-').map(Number);
                                setFormData(prev => ({...prev, day: d, month: m, year: y}));
                            }
                          }}
                          className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-700 outline-none"
                       />
                    </div>
                    
                    <div className="md:col-span-2">
                       <div className="grid grid-cols-2 gap-4">
                           <div>
                              <label className="text-xs font-bold text-slate-500 uppercase">Tổng số đội viên</label>
                              <input type="number" name="totalMembers" value={formData.totalMembers} onChange={handleInputChange} className="w-full p-2 border rounded-lg font-bold" />
                           </div>
                           <div>
                              <label className="text-xs font-bold text-slate-500 uppercase">Số lượng vắng</label>
                              <div className="p-2 bg-red-50 text-red-700 font-bold rounded-lg border border-red-100 text-center">{formData.absentees.length}</div>
                           </div>
                       </div>
                    </div>
                    
                    <div className="md:col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <h5 className="text-xs font-bold uppercase text-slate-500 mb-2">Thêm người vắng mặt</h5>
                      <div className="flex gap-2 mb-2">
                          <input value={newAbsenteeName} onChange={e => setNewAbsenteeName(e.target.value)} placeholder="Họ tên..." className="flex-1 p-2 border rounded text-sm" />
                          <input value={newAbsenteeReason} onChange={e => setNewAbsenteeReason(e.target.value)} placeholder="Lý do..." className="flex-1 p-2 border rounded text-sm" />
                          <button onClick={() => setNewAbsenteeHasReason(!newAbsenteeHasReason)} className={`px-3 rounded text-xs font-bold ${newAbsenteeHasReason ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                             {newAbsenteeHasReason ? 'Có phép' : 'Không phép'}
                          </button>
                          <button onClick={handleAddAbsentee} className="bg-blue-500 text-white px-3 rounded-lg hover:bg-blue-600"><Plus size={18}/></button>
                      </div>
                      <div className="space-y-1">
                          {formData.absentees.map(a => (
                              <div key={a.id} className="flex justify-between items-center bg-white p-2 rounded border border-slate-100 text-sm">
                                  <span>{a.name} <span className="text-slate-400">({a.hasReason ? 'Có phép' : 'Không phép'})</span> {a.reason && `- ${a.reason}`}</span>
                                  <button onClick={() => handleRemoveAbsentee(a.id)} className="text-red-400 hover:text-red-600"><Trash2 size={14}/></button>
                              </div>
                          ))}
                      </div>
                    </div>
                </div>
             </CollapsibleSection>
           )}

           {/* Section 2: Personnel (Only for MINUTES) */}
           {formData.docType === 'MINUTES' && (
             <CollapsibleSection 
                title="2. Nhân sự Đại hội" 
                icon={Users} 
                isOpen={openSection === 'PERSONNEL'} 
                onToggle={() => toggleSection('PERSONNEL')}
                hasData={!!formData.chairman}
                gradient="indigo"
             >
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                           <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Chi đội trưởng (Điều khiển)</label>
                           <input name="commander" value={formData.commander} onChange={handleInputChange} className="w-full p-2 border rounded text-sm font-medium" placeholder="Người điều khiển nghi lễ" />
                        </div>
                        <div>
                           <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Chủ tịch đoàn</label>
                           <input name="chairman" value={formData.chairman} onChange={handleInputChange} className="w-full p-2 border rounded text-sm font-medium" placeholder="Chủ trì đại hội" />
                        </div>
                        <div>
                           <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Thư ký</label>
                           <input name="secretary" value={formData.secretary} onChange={handleInputChange} className="w-full p-2 border rounded text-sm font-medium" placeholder="Ghi biên bản" />
                        </div>
                        <div>
                           <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Báo cáo viên</label>
                           <input name="reporter" value={formData.reporter} onChange={handleInputChange} className="w-full p-2 border rounded text-sm font-medium" placeholder="Người đọc báo cáo" />
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Ban Chỉ Huy Chi đội mới (Dự kiến)</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                            {formData.committeeMembers.map((mem, idx) => (
                                <input 
                                  key={idx}
                                  value={mem}
                                  onChange={(e) => handleArrayChange(idx, e.target.value, 'committeeMembers')}
                                  className="p-2 border rounded text-sm"
                                  placeholder={`Thành viên ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
             </CollapsibleSection>
           )}

           {/* Section 3: Program Content */}
           {formData.docType === 'PROGRAM' && (
             <CollapsibleSection 
                title="3. Nội dung chương trình" 
                icon={Briefcase} 
                isOpen={openSection === 'PROGRAM_CONTENT'} 
                onToggle={() => toggleSection('PROGRAM_CONTENT')}
                hasData={formData.programs.length > 0}
                gradient="orange"
             >
                <div className="space-y-6">
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Chủ đề năm học</label>
                      <textarea 
                        name="themeText"
                        value={formData.themeText}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full p-3 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 outline-none"
                      />
                   </div>

                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Chủ điểm tháng của Đội</label>
                      <textarea 
                        name="monthlyThemes"
                        value={formData.monthlyThemes}
                        onChange={handleInputChange}
                        rows={6}
                        className="w-full p-3 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 outline-none"
                        placeholder="Nhập chủ điểm từng tháng..."
                      />
                   </div>
                   
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Các chương trình hoạt động cụ thể</label>
                      <div className="space-y-4">
                         {formData.programs.map((prog) => (
                            <div key={prog.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative group hover:border-blue-300 transition-colors">
                               <button onClick={() => handleRemoveProgram(prog.id)} className="absolute top-2 right-2 p-1 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded transition-all opacity-0 group-hover:opacity-100">
                                  <Trash2 size={14} />
                               </button>
                               <input 
                                  value={prog.name}
                                  onChange={(e) => handleProgramChange(prog.id, 'name', e.target.value)}
                                  className="w-full bg-transparent border-b border-slate-200 font-bold text-slate-800 mb-2 focus:border-blue-500 outline-none pb-1 text-sm"
                                  placeholder="Tên chương trình..."
                               />
                               <textarea 
                                  value={prog.content}
                                  onChange={(e) => handleProgramChange(prog.id, 'content', e.target.value)}
                                  className="w-full bg-transparent text-sm text-slate-600 outline-none resize-none"
                                  rows={4}
                                  placeholder="Nội dung chi tiết..."
                               />
                            </div>
                         ))}
                         <button onClick={handleAddProgram} className="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 font-bold text-sm hover:bg-slate-50 hover:text-blue-500 transition-colors flex items-center justify-center gap-2">
                            <Plus size={16}/> Thêm chương trình
                         </button>
                      </div>
                   </div>
                </div>
             </CollapsibleSection>
           )}

           {/* Section 3 (REGISTER): Emulation Content */}
           {formData.docType === 'REGISTER' && (
             <CollapsibleSection 
                title="3. Nội dung Đăng ký thi đua" 
                icon={Award} 
                isOpen={openSection === 'REGISTER_CONTENT'} 
                onToggle={() => toggleSection('REGISTER_CONTENT')}
                hasData={formData.emulationTargets.length > 0}
                gradient="emerald"
             >
                <div className="space-y-8">
                   <div>
                      <h4 className="text-sm font-bold uppercase text-orange-700 mb-3 flex items-center gap-2">
                         <BookOpen size={18}/> Tiểu sử & Truyền thống
                      </h4>
                      <textarea 
                        name="biography"
                        value={formData.biography}
                        onChange={handleInputChange}
                        rows={8}
                        className="w-full p-4 bg-orange-50 border border-orange-200 rounded-xl text-sm text-slate-700 outline-none leading-relaxed"
                        placeholder="Nhập tiểu sử anh hùng hoặc địa danh mà Chi đội mang tên..."
                      />
                   </div>

                   <div>
                      <h4 className="text-sm font-bold uppercase text-emerald-700 mb-3 flex items-center gap-2">
                         <Target size={18}/> Các chỉ tiêu đăng ký (20 Tiêu chí)
                      </h4>
                      <div className="space-y-3">
                         {formData.emulationTargets.map((target, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                               <span className="bg-emerald-100 text-emerald-700 font-bold text-xs w-6 h-6 flex items-center justify-center rounded-full mt-2 flex-shrink-0">
                                  {idx + 1}
                               </span>
                               <div className="flex-1 relative group">
                                  <textarea 
                                    value={target}
                                    onChange={(e) => handleArrayChange(idx, e.target.value, 'emulationTargets')}
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 resize-y min-h-[60px]"
                                  />
                                  <button 
                                    onClick={() => handleRemoveEmulationTarget(idx)}
                                    className="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                  >
                                     <Trash2 size={14}/>
                                  </button>
                               </div>
                            </div>
                         ))}
                         <button onClick={handleAddEmulationTarget} className="w-full py-3 border-2 border-dashed border-emerald-200 bg-emerald-50/50 rounded-lg text-emerald-600 font-bold text-sm hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2">
                            <Plus size={16}/> Thêm tiêu chí
                         </button>
                      </div>
                   </div>
                </div>
             </CollapsibleSection>
           )}

           {/* Section 4: Targets (Only for Program) */}
           {formData.docType === 'PROGRAM' && (
             <CollapsibleSection 
                title="4. Chỉ tiêu phấn đấu" 
                icon={Target} 
                isOpen={openSection === 'TARGETS'} 
                onToggle={() => toggleSection('TARGETS')}
                hasData={true}
                gradient="emerald"
             >
                <div className="space-y-6">
                    {/* Conduct */}
                    <div>
                       <h5 className="text-xs font-bold uppercase text-emerald-600 mb-2">Hạnh kiểm</h5>
                       <div className="grid grid-cols-5 gap-2">
                          <div><label className="text-[10px] block text-slate-500">Tổng</label><input type="number" name="targetConductTotal" value={formData.targetConductTotal} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm font-bold bg-slate-50"/></div>
                          <div><label className="text-[10px] block text-slate-500">Tốt</label><input type="number" name="targetConductGood" value={formData.targetConductGood} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm"/></div>
                          <div><label className="text-[10px] block text-slate-500">Khá</label><input type="number" name="targetConductFair" value={formData.targetConductFair} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm"/></div>
                          <div><label className="text-[10px] block text-slate-500">TB</label><input type="number" name="targetConductAvg" value={formData.targetConductAvg} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm"/></div>
                          <div><label className="text-[10px] block text-slate-500">Yếu</label><input type="number" name="targetConductWeak" value={formData.targetConductWeak} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm"/></div>
                       </div>
                    </div>

                    {/* Academic */}
                     <div>
                       <h5 className="text-xs font-bold uppercase text-blue-600 mb-2">Học lực</h5>
                       <div className="grid grid-cols-5 gap-2">
                          <div><label className="text-[10px] block text-slate-500">Tổng</label><input type="number" name="targetAcademicTotal" value={formData.targetAcademicTotal} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm font-bold bg-slate-50"/></div>
                          <div><label className="text-[10px] block text-slate-500">Giỏi</label><input type="number" name="targetAcademicGood" value={formData.targetAcademicGood} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm"/></div>
                          <div><label className="text-[10px] block text-slate-500">Khá</label><input type="number" name="targetAcademicFair" value={formData.targetAcademicFair} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm"/></div>
                          <div><label className="text-[10px] block text-slate-500">TB</label><input type="number" name="targetAcademicAvg" value={formData.targetAcademicAvg} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm"/></div>
                          <div><label className="text-[10px] block text-slate-500">Yếu</label><input type="number" name="targetAcademicWeak" value={formData.targetAcademicWeak} onChange={handleInputChange} className="w-full p-1.5 border rounded text-sm"/></div>
                       </div>
                    </div>
                </div>
             </CollapsibleSection>
           )}

           {/* Section 5: Signatures */}
           <CollapsibleSection 
              title="5. Ký duyệt & Xác nhận" 
              icon={FileSignature} 
              isOpen={openSection === 'SIGNATURES'} 
              onToggle={() => toggleSection('SIGNATURES')}
              gradient="slate"
           >
              <div className="mb-4 text-xs text-slate-500 italic">
                 Chữ ký sẽ được chèn vào văn bản khi in ấn/xuất file.
              </div>

              {formData.docType === 'PROGRAM' || formData.docType === 'REGISTER' ? (
                 <div className={`grid grid-cols-1 md:grid-cols-${formData.docType === 'REGISTER' ? '2' : '3'} gap-6`}>
                    <div>
                       <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Tổng phụ trách</label>
                       <input name="tptName" value={formData.tptName} onChange={handleInputChange} className="w-full p-2 border rounded mb-2 text-sm" placeholder="Họ tên TPT"/>
                       <SignaturePad 
                          signType={formData.tptSignType}
                          onTypeChange={(t) => setFormData(prev => ({...prev, tptSignType: t}))}
                          value={formData.tptSignImage} 
                          onChange={(val) => setFormData(prev => ({...prev, tptSignImage: val}))} 
                       />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-slate-500 uppercase mb-2">GV Chủ nhiệm</label>
                       <input name="teacherName" value={formData.teacherName} onChange={handleInputChange} className="w-full p-2 border rounded mb-2 text-sm" placeholder="Họ tên GVCN"/>
                       <SignaturePad 
                          signType={formData.teacherSignType}
                          onTypeChange={(t) => setFormData(prev => ({...prev, teacherSignType: t}))}
                          value={formData.teacherSignImage} 
                          onChange={(val) => setFormData(prev => ({...prev, teacherSignImage: val}))} 
                       />
                    </div>
                    {formData.docType === 'PROGRAM' && (
                      <div>
                         <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Chi đội trưởng</label>
                         <input name="leaderName" value={formData.leaderName} onChange={handleInputChange} className="w-full p-2 border rounded mb-2 text-sm" placeholder="Họ tên CĐT"/>
                         <SignaturePad 
                            signType={formData.leaderSignType}
                            onTypeChange={(t) => setFormData(prev => ({...prev, leaderSignType: t}))}
                            value={formData.leaderSignImage} 
                            onChange={(val) => setFormData(prev => ({...prev, leaderSignImage: val}))} 
                         />
                      </div>
                    )}
                 </div>
              ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Tổng phụ trách</label>
                       <input name="tptName" value={formData.tptName} onChange={handleInputChange} className="w-full p-2 border rounded mb-2 text-sm" placeholder="Họ tên TPT"/>
                       <SignaturePad 
                          signType={formData.tptSignType}
                          onTypeChange={(t) => setFormData(prev => ({...prev, tptSignType: t}))}
                          value={formData.tptSignImage} 
                          onChange={(val) => setFormData(prev => ({...prev, tptSignImage: val}))} 
                       />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Thư ký</label>
                       <input name="secretary" value={formData.secretary} onChange={handleInputChange} className="w-full p-2 border rounded mb-2 text-sm" placeholder="Họ tên Thư ký"/>
                       <SignaturePad 
                          signType={formData.secretarySignType}
                          onTypeChange={(t) => setFormData(prev => ({...prev, secretarySignType: t}))}
                          value={formData.secretarySignImage} 
                          onChange={(val) => setFormData(prev => ({...prev, secretarySignImage: val}))} 
                       />
                    </div>
                 </div>
              )}
           </CollapsibleSection>
        </div>
     </div>
  );
};
