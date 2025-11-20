
export enum Role {
  COMMANDER = 'Ban Chỉ Huy',
  MEMBER = 'Đội Viên',
  STAR_LEADER = 'Phụ Trách Sao',
}

// Các đội chuyên trách (Page 34-40)
export enum SpecializedTeam {
  RED_STAR = 'Đội Sao Đỏ',
  PROPAGANDA = 'Tuyên truyền Măng non',
  RED_CROSS = 'Chữ Thập Đỏ',
  SKILLS = 'Đội Kỹ Năng',
  CEREMONY = 'Đội Nghi Thức',
  NONE = 'Không'
}

export enum UserRole {
  TPT = 'TPT', // Tổng phụ trách - Full Access
  THU_KY = 'THU_KY', // Thư ký
  BGH = 'BGH', // Ban giám hiệu - Read Only
  GVCN = 'GVCN', // Giáo viên chủ nhiệm - Class Scoped
  BCH = 'BCH', // Ban chỉ huy (Học sinh) - Basic View
}

export enum ActivityType {
  CEREMONY = 'Lễ Hội/Chào Cờ',
  COMPETITION = 'Hội Thi',
  CHARITY = 'Từ Thiện/Xã Hội',
  TRAINING = 'Tập Huấn',
  MEETING = 'Họp/Đại Hội',
  MOVEMENT = 'Phong Trào (Kế hoạch nhỏ...)',
  OTHER = 'Khác',
}

export interface Member {
  id: string;
  name: string;
  class: string;
  role: Role;
  specializedTeam?: SpecializedTeam; // Bổ sung đội chuyên trách
  dob?: string;
  address?: string; // Địa chỉ/SĐT theo mẫu
  notes?: string;
}

export interface PlanItem {
  id: string;
  month: number;
  week?: number; // Bổ sung tuần
  content: string;
  implementation?: string; // Tổ chức thực hiện (Page 10)
  status: 'pending' | 'in-progress' | 'completed';
  attachments?: string[]; // Bổ sung danh sách file đính kèm
}

export interface GeneralInfo {
  district: string; // Huyện/Quận (Page 2)
  schoolName: string;
  teamName: string;
  biography: string; // Tiểu sử anh hùng/địa danh (Page 4)
  year: string;
  theme: string;
  focus: string;
  congressResolution?: string; // Nghị quyết đại hội
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  type: ActivityType;
  description: string;
  attendeesCount: number;
  uncleHoTeachingsApplied?: string[];
}

// Quản lý phong trào cụ thể (Măng non, Kế hoạch nhỏ...) - Page 42-50
export interface MovementRecord {
  id: string;
  name: string; // Tên công trình/phong trào
  type: 'MANG_NON' | 'KE_HOACH_NHO' | 'BAN_NGHEO' | 'KHAC';
  class: string; // Chi đội thực hiện
  value: string; // Giá trị/Số lượng (VD: 200kg giấy, 500.000đ)
  date: string;
  notes?: string;
}

// Sổ quỹ (Page 52)
export interface FinanceRecord {
  id: string;
  date: string;
  content: string;
  amount: number;
  type: 'IN' | 'OUT'; // Thu hoặc Chi
  notes?: string;
}

// Thống kê số liệu tổ chức (Page 32)
export interface OrganizationalStats {
  totalStudents: number;
  totalStudentsFemale: number;
  totalMembers: number; // Đội viên
  totalMembersFemale: number;
  totalClasses: number;
  poorStudents: number; // Học sinh nghèo
  policyStudents: number; // Con chính sách
  ethnicStudents: number; // Dân tộc
}

export interface MeetingMinute {
  id: string;
  title: string;
  date: string;
  type: 'Chi đội' | 'Ban Chỉ Huy' | 'Khác';
  content: string;
  attendees: string;
}

// App State Interface
export interface AppData {
  generalInfo: GeneralInfo;
  stats: OrganizationalStats; // Bổ sung thống kê
  members: Member[];
  plans: PlanItem[];
  activities: Activity[];
  movements: MovementRecord[]; // Bổ sung phong trào
  finance: FinanceRecord[]; // Bổ sung tài chính
  minutes: MeetingMinute[];
}