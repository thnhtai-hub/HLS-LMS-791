
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
    VietnamLogo, 
    ClipboardListIcon, 
    DocumentTextIcon, 
    AcademicCapIcon, 
    DesktopComputerIcon,
    FolderIcon,
    DocumentCheckIcon,
    BookOpenIcon,
    ArrowLeftIcon,
    UsersIcon,
    CheckCircleIcon,
    KiemTraIcon,
    ArrowRightIcon,
    SearchIcon,
    LayoutGridIcon,
    BellIcon,
    UserCircleIcon,
    ChevronDownIcon,
    FireIcon,
    SmileyIcon,
    PlusIcon,
    PencilIcon,
    TrashIcon,
    CalendarIcon,
    NotebookPenIcon,
    LibraryIcon,
    PackageIcon,
    CheckSquareIcon,
    WorkflowIcon,
    BookIcon,
    LockIcon,
    MoreVerticalIcon,
    LockOpenIcon,
    XIcon,
    ExclamationCircleIcon,
    MenuIcon,
    ScanIcon,
    RulerIcon,
    HeartIcon,
    GlobeIcon,
    BeakerIcon,
    CogIcon,
    EyeIcon
} from './Icons';

interface SampleScreenProps {
  onBack: () => void;
  initialView?: 'main' | 'course_management' | 'classroom' | 'student_dashboard';
  context?: string | null;
}

interface CardProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

interface DashboardCardProps {
  icon: React.ReactNode;
  label: string;
  iconBg: string;
  onClick?: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ icon, label, iconBg, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="flex flex-col items-center text-center group cursor-pointer hover:bg-slate-50 p-4 rounded-xl transition-all duration-200 border border-slate-200 hover:border-blue-300 hover:shadow-md min-h-[140px] justify-center bg-white h-full"
    >
      <div className={`w-12 h-12 ${iconBg} rounded-lg flex items-center justify-center mb-4 border border-slate-100`}>
        {icon}
      </div>
      <span className="text-slate-700 font-medium text-xs md:text-sm group-hover:text-blue-700 transition-colors px-1 leading-relaxed whitespace-nowrap">
        {label}
      </span>
    </div>
  );
};

const DefaultHeader: React.FC = () => (
    <header className="bg-[#1976D2] text-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="flex items-center space-x-3">
          <div className="bg-white rounded-full p-0.5">
              <VietnamLogo className="h-10 w-10" />
          </div>
          <span className="text-lg font-bold">MN-TH-THCS-THPT Sao Mai</span>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors hidden md:block">Liên hệ</button>
          <button className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors hidden md:block">Hướng dẫn sử dụng</button>
          <button className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 text-xs font-bold">NL</span>
              <span>Xin chào, Nguyễn Cẩm Ly</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </button>
        </div>
      </div>
    </header>
);

const MainSampleView: React.FC<{ onNavigateToCourseManagement: () => void, onBack: () => void }> = ({ onNavigateToCourseManagement, onBack }) => (
  <div className="min-h-screen bg-slate-50 p-4 flex flex-col justify-center items-center">
      <div className="max-w-3xl w-full">
        <div className="flex flex-wrap gap-3 mb-6">
           <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg shadow-sm border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all font-medium text-sm"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Quay lại trang trước
          </button>
          
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg shadow-sm border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all font-medium text-sm"
          >
            <WorkflowIcon className="w-4 h-4" />
            Quay lại bài trình bày
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl px-8 py-10 border border-slate-200">
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Hệ thống quản lý trường học</h1>
            <p className="text-slate-500">Chọn chức năng bạn muốn sử dụng</p>
          </div>

          <div className="space-y-8">
            <div className="rounded-xl shadow-sm overflow-hidden border border-slate-100">
              <div className="bg-blue-700 py-3 px-6">
                <h2 className="text-white font-bold text-sm uppercase tracking-wide">
                  QUẢN LÝ CƠ SỞ DỮ LIỆU NHÀ TRƯỜNG
                </h2>
              </div>
              <div className="bg-white p-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <DashboardCard 
                    icon={<CalendarIcon className="w-8 h-8 text-blue-500" />}
                    label="Thời khóa biểu"
                    iconBg="bg-blue-50"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl shadow-sm overflow-hidden border border-slate-100">
              <div className="bg-[#8b2cb8] py-3 px-6">
                <h2 className="text-white font-bold text-sm uppercase tracking-wide">
                  QUẢN LÝ SỔ SÁCH NHÀ TRƯỜNG
                </h2>
              </div>
              <div className="bg-white p-6">
                <div className="grid grid-cols-3 gap-4">
                  <DashboardCard 
                    icon={<NotebookPenIcon className="w-8 h-8 text-cyan-600" />}
                    label="Sổ theo dõi và đánh giá HS"
                    iconBg="bg-cyan-50"
                  />
                  <DashboardCard 
                    icon={<AcademicCapIcon className="w-8 h-8 text-slate-700" />}
                    label="Học bạ số"
                    iconBg="bg-slate-100"
                  />
                   <DashboardCard 
                    icon={<BookOpenIcon className="w-8 h-8 text-amber-700" />}
                    label="Sổ ghi điểm"
                    iconBg="bg-amber-50"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl shadow-sm overflow-hidden border border-slate-100">
              <div className="bg-[#a05e0b] py-3 px-6">
                <h2 className="text-white font-bold text-sm uppercase tracking-wide">
                  QUẢN LÝ HỌC TẬP TRỰC TUYẾN
                </h2>
              </div>
              <div className="bg-white p-6">
                <div className="grid grid-cols-4 gap-3">
                  <DashboardCard 
                    icon={<LibraryIcon className="w-8 h-8 text-indigo-600" />}
                    label="Thư viện số"
                    iconBg="bg-indigo-50"
                  />
                  <DashboardCard 
                    icon={<BookIcon className="w-8 h-8 text-red-500" />}
                    label="Quản lý khóa học"
                    iconBg="bg-red-50"
                    onClick={onNavigateToCourseManagement}
                  />
                  <DashboardCard 
                    icon={<PackageIcon className="w-8 h-8 text-orange-500" />}
                    label="Kho Học Liệu"
                    iconBg="bg-orange-50"
                  />
                   <DashboardCard 
                    icon={<CheckSquareIcon className="w-8 h-8 text-emerald-500" />}
                    label="Duyệt học liệu"
                    iconBg="bg-emerald-50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
);

interface Course {
    classTag: string;
    title: string;
    studentCount: number;
    color: string;
    gradient: string;
}

const CourseManagementView: React.FC<{ 
  onSelectCourse: (course: Course) => void;
  onBackToMain: () => void;
  onExit: () => void;
}> = ({ onSelectCourse, onBackToMain, onExit }) => {
  const [selectedGrade, setSelectedGrade] = useState<string>('all');

  const allGrades = useMemo(() => {
      const generateClasses = (grade: string, count: number, startIdx: number = 1) => {
        return Array.from({ length: count }, (_, i) => ({
          id: `${grade}A${startIdx + i}`,
          name: `${grade}A${startIdx + i}`,
          studentCount: Math.floor(Math.random() * (15 - 2 + 1) + 2), 
          subject: 'Lịch sử và Địa lí'
        }));
      };

      const classesGrade6 = generateClasses('6', 10);
      const classesGrade7 = generateClasses('7', 5);
      const classesGrade8 = generateClasses('8', 5);
      const classesGrade9 = generateClasses('9', 5);

      return [
        { id: '6', label: 'Khối 06', classes: classesGrade6 },
        { id: '7', label: 'Khối 07', classes: classesGrade7 },
        { id: '8', label: 'Khối 08', classes: classesGrade8 },
        { id: '9', label: 'Khối 09', classes: classesGrade9 },
      ];
  }, []);

  const totalClasses = 25; 

  const filteredGrades = selectedGrade === 'all' 
    ? allGrades 
    : allGrades.filter(g => g.id === selectedGrade);

  const handleEnterClass = (cls: any) => {
    onSelectCourse({
        classTag: cls.name,
        title: `${cls.subject}`,
        studentCount: cls.studentCount,
        color: 'bg-indigo-600',
        gradient: 'bg-indigo-600'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8 font-sans">
      <div className="flex flex-wrap gap-3 mb-6">
        <button 
          onClick={onBackToMain}
          className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg shadow-sm border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all font-medium text-sm"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Quay lại trang trước
        </button>
        
        <button 
          onClick={onExit}
          className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg shadow-sm border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all font-medium text-sm"
        >
          <WorkflowIcon className="w-4 h-4" />
          Quay lại bài trình bày
        </button>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Năm học 2025 - Học kỳ 1</h1>
        <p className="text-slate-600 mt-1 text-sm font-medium">Tổng số lớp được phân công: <span className="text-blue-600">{totalClasses}</span></p>
      </div>

      <div className="mb-8">
        <label className="block text-slate-700 font-medium mb-2">Lọc theo khối lớp:</label>
        <div className="relative w-full">
          <select 
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="w-full appearance-none bg-white border border-slate-300 hover:border-slate-400 px-4 py-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-700"
          >
            <option value="all">Tất cả</option>
            <option value="6">Khối 6</option>
            <option value="7">Khối 7</option>
            <option value="8">Khối 8</option>
            <option value="9">Khối 9</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
             <ChevronDownIcon className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {filteredGrades.map((gradeGroup) => (
          <div key={gradeGroup.id}>
            <h2 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">
              {gradeGroup.label} <span className="text-slate-500 font-normal text-sm ml-1">({gradeGroup.classes.length} Lớp)</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {gradeGroup.classes.map((cls) => (
                <div key={cls.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow flex flex-col justify-between h-full">
                  
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-blue-100 text-blue-700 font-bold text-xs px-2.5 py-1 rounded uppercase">
                      {cls.name}
                    </span>
                    <div className="flex items-center bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-1 rounded">
                      <UsersIcon className="w-3 h-3 mr-1.5" />
                      {cls.studentCount} HS
                    </div>
                  </div>

                  <h3 className="text-slate-900 font-bold text-base mb-6">
                    {cls.subject}
                  </h3>

                  <button 
                    onClick={() => handleEnterClass(cls)}
                    className="w-full bg-[#4F46E5] hover:bg-[#4338ca] text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors mt-auto"
                  >
                    Vào lớp học
                    <ArrowRightIcon className="w-4.5 h-4.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Helper components implementations
const SelectMaterialModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Chọn học liệu</h3>
            <p className="text-gray-600 mb-4">Danh sách học liệu sẽ hiển thị ở đây.</p>
            <div className="flex justify-end">
                <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Đóng</button>
            </div>
        </div>
    </div>
);

const MaterialEditorOverlay: React.FC<{ onClose: () => void, lessonName: string }> = ({ onClose, lessonName }) => (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
            <h2 className="text-xl font-bold">Soạn học liệu: {lessonName}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full"><XIcon className="w-6 h-6"/></button>
        </div>
        <div className="flex-1 p-8 flex items-center justify-center text-gray-500">
            Trình soạn thảo học liệu
        </div>
    </div>
);

const StudentLessonPlayerView: React.FC<{ onBack: () => void }> = ({ onBack }) => (
    <div className="min-h-screen bg-white">
         <div className="p-4 border-b flex items-center gap-4">
            <button onClick={onBack}><ArrowLeftIcon className="w-6 h-6"/></button>
            <h1 className="text-lg font-bold">Bài học</h1>
         </div>
         <div className="p-8 text-center text-gray-500">Nội dung bài học cho học sinh</div>
    </div>
);

const TeacherStudentProgressOverlay: React.FC<{ onClose: () => void, studentName: string }> = ({ onClose, studentName }) => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <div className="flex justify-between mb-4">
                <h3 className="text-lg font-bold">Tiến độ: {studentName}</h3>
                <button onClick={onClose}><XIcon className="w-5 h-5"/></button>
            </div>
            <div className="h-40 bg-gray-100 rounded flex items-center justify-center text-gray-500">Biểu đồ tiến độ</div>
        </div>
    </div>
);

const UploadPdfModal: React.FC<{ onClose: () => void, onContinue: () => void }> = ({ onClose, onContinue }) => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h3 className="text-lg font-bold mb-4">Tải lên PDF đề thi</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
                <p className="text-gray-500">Kéo thả file vào đây hoặc click để chọn</p>
            </div>
            <div className="flex justify-end gap-3">
                <button onClick={onClose} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Hủy</button>
                <button onClick={onContinue} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Tiếp tục</button>
            </div>
        </div>
    </div>
);

const CreateTestView: React.FC<{ onBack: () => void, onSave: () => void }> = ({ onBack, onSave }) => (
    <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full"><ArrowLeftIcon className="w-5 h-5"/></button>
                <h1 className="text-xl font-bold">Tạo bài kiểm tra mới</h1>
            </div>
            <button onClick={onSave} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Lưu & Xuất bản</button>
        </div>
        <div className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded-xl shadow-sm">
             <div className="space-y-4">
                 <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề bài kiểm tra</label>
                     <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2" placeholder="Nhập tiêu đề..." />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Thời gian (phút)</label>
                         <input type="number" className="w-full border border-gray-300 rounded-lg px-4 py-2" defaultValue={45} />
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Ngày bắt đầu</label>
                         <input type="date" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                     </div>
                 </div>
                 <div className="pt-4 border-t">
                     <h3 className="font-medium text-gray-900 mb-4">Danh sách câu hỏi</h3>
                     <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg text-gray-500">
                         Chưa có câu hỏi nào. Nhấn vào nút thêm để tạo câu hỏi.
                     </div>
                 </div>
             </div>
        </div>
    </div>
);

const NotificationPopup = () => null;

const StudentHeader: React.FC<{ user?: any }> = () => (
    <div className="bg-white shadow-sm border-b px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <VietnamLogo className="w-8 h-8"/>
            <span className="font-bold text-gray-800">LMS Học Sinh</span>
        </div>
        <div className="flex items-center gap-4">
            <BellIcon className="w-6 h-6 text-gray-500"/>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">HS</div>
        </div>
    </div>
);

const StudentDashboardView: React.FC<{ onBack: () => void, onNavigateToSubject: (s: string) => void }> = ({ onBack, onNavigateToSubject }) => (
    <div className="min-h-screen bg-gray-50">
        <StudentHeader />
        <div className="container mx-auto px-4 py-6">
            <button onClick={onBack} className="mb-4 text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1"><ArrowLeftIcon className="w-4 h-4"/> Quay lại</button>
            <h1 className="text-2xl font-bold mb-6">Môn học của tôi</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div onClick={() => onNavigateToSubject('History')} className="bg-white p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition">
                    <div className="h-32 bg-orange-100 rounded-lg mb-4 flex items-center justify-center"><GlobeIcon className="w-12 h-12 text-orange-500"/></div>
                    <h3 className="font-bold text-lg mb-2">Lịch sử và Địa lý</h3>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full w-2/3"></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Tiến độ: 65%</p>
                </div>
            </div>
        </div>
    </div>
);

const StudentSubjectDetailView: React.FC<{ onBackToDashboard: () => void, onExit: () => void }> = ({ onBackToDashboard, onExit }) => (
    <div className="min-h-screen bg-white">
        <StudentHeader />
        <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBackToDashboard} className="p-2 hover:bg-gray-100 rounded-full"><ArrowLeftIcon className="w-5 h-5"/></button>
                <h1 className="text-2xl font-bold">Lịch sử và Địa lý - Lớp 6A10</h1>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                     <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                         <h3 className="font-bold">Bài 1: Hệ thống kinh vĩ tuyến</h3>
                         <p className="text-sm text-gray-500">Đã hoàn thành</p>
                     </div>
                     <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                         <h3 className="font-bold">Bài 2: Ký hiệu bản đồ</h3>
                         <p className="text-sm text-gray-500">Đang học</p>
                     </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl h-fit">
                    <h3 className="font-bold mb-4">Thông tin lớp học</h3>
                    <p className="text-sm text-gray-600 mb-2">Giáo viên: Nguyễn Cẩm Ly</p>
                    <button onClick={onExit} className="w-full mt-4 py-2 border border-gray-300 rounded bg-white hover:bg-gray-50">Thoát</button>
                </div>
            </div>
        </div>
    </div>
);

const StudentExamListView: React.FC<{ onBack: () => void }> = ({ onBack }) => (
    <div className="min-h-screen bg-gray-50">
        <StudentHeader />
        <div className="container mx-auto px-4 py-6">
            <button onClick={onBack} className="mb-4 text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1"><ArrowLeftIcon className="w-4 h-4"/> Quay lại</button>
            <h1 className="text-2xl font-bold mb-6">Bài kiểm tra</h1>
            <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 border rounded-lg bg-blue-50 border-blue-200">
                        <div>
                            <h3 className="font-bold text-blue-900">Kiểm tra 15 phút - Lịch sử</h3>
                            <p className="text-sm text-blue-700">Hạn chót: Hôm nay, 20:00</p>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium">Làm bài</button>
                    </div>
                    <div className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                            <h3 className="font-bold text-gray-900">Kiểm tra giữa kỳ</h3>
                            <p className="text-sm text-gray-500">Ngày thi: 15/11/2025</p>
                        </div>
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-sm font-medium">Chưa mở</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

interface Lesson {
  id: number | string;
  name: string;
  materialsCount: number;
  status: 'Chưa dạy' | 'Đã dạy';
}

interface ClassroomViewProps {
    course: Course;
    onBackToCourseManagement: () => void;
    onNavigateToSelectMaterial: () => void;
    onNavigateToCreateTest: () => void;
    onNavigateToQuizStudents: (quizId: number) => void;
    onExit: () => void;
    context?: string | null;
    quizzes: any[];
    onAddQuiz: () => void;
    currentDate?: Date | null; 
}

const QuizStudentListView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    // Data matched to the screenshot requirement: 9 total (8 not started, 1 graded)
    const [students, setStudents] = useState([
        { name: 'Trần Thị Mai Hương', id: '792698995394', status: 'not_started' },
        { name: 'Hoàng Thu Hằng', id: '792698995395', status: 'not_started' },
        { name: 'Lê Văn Hoàng', id: '792698995396', status: 'not_started' },
        { name: 'Trần Thị B', id: '792698995002', status: 'not_started' },
        { name: 'Phạm Văn D', id: '792698995004', status: 'not_started' },
        { name: 'Nguyễn Văn E', id: '792698995005', status: 'not_started' },
        { name: 'Nguyễn Văn F', id: '792698995006', status: 'not_started' },
        { name: 'Nguyễn Văn G', id: '792698995007', status: 'not_started' },
        { name: 'Nguyễn Minh Toàn', id: '792698995333', status: 'graded' },
    ]);

    const statuses = [
        { key: 'all', label: 'Tất cả' },
        { key: 'not_started', label: 'Chưa làm bài' },
        { key: 'in_progress', label: 'Đang làm bài' },
        { key: 'submitted', label: 'Đã nộp bài' },
        { key: 'graded', label: 'Đã chấm điểm' } // Added new tab
    ];

    const [currentFilter, setCurrentFilter] = useState('all');

    const statusCounts = useMemo(() => {
        const counts: Record<string, number> = { all: students.length };
        students.forEach(student => {
            counts[student.status] = (counts[student.status] || 0) + 1;
        });
        statuses.forEach(status => {
            if (status.key !== 'all' && !counts.hasOwnProperty(status.key)) {
                counts[status.key] = 0;
            }
        });
        return counts;
    }, [students]);

    const filteredStudents = useMemo(() => {
        if (currentFilter === 'all') {
            return students;
        }
        return students.filter(student => student.status === currentFilter);
    }, [students, currentFilter]);

    const getStatusLabel = (statusKey: string) => {
        const status = statuses.find(s => s.key === statusKey);
        return status ? status.label : 'Không rõ';
    };

    const getBorderClass = (status: string) => {
        switch (status) {
            case 'not_started': return 'border-red-400';
            case 'in_progress': return 'border-amber-400';
            case 'submitted': return 'border-green-400';
            case 'graded': return 'border-purple-400';
            default: return 'border-gray-300';
        }
    };
    
    const getStatusTagClasses = (status: string) => {
        switch (status) {
            case 'not_started': return 'bg-red-100 text-red-700';
            case 'in_progress': return 'bg-amber-100 text-amber-700';
            case 'submitted': return 'bg-green-100 text-green-700';
            case 'graded': return 'bg-purple-100 text-purple-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="pb-10 min-h-screen bg-[#f4f7fa]">
            <nav className="bg-white shadow-md sticky top-0 z-10">
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-xl font-bold text-gray-800">Quản lý Khóa học</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            <button className="p-2 text-gray-500 rounded-full hover:bg-gray-100 transition duration-150" title="Tìm kiếm">
                                <SearchIcon className="w-6 h-6" />
                            </button>
                            <button className="p-2 text-gray-500 rounded-full hover:bg-gray-100 transition duration-150 relative" title="Thông báo">
                                <BellIcon className="w-6 h-6" />
                                <span className="absolute top-1 right-1 block h-2 w-2 rounded-full ring-2 ring-white bg-red-500"></span>
                            </button>
                            <button className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition duration-150" title="Quay lại trang chủ">
                                <WorkflowIcon className="w-5 h-5" />
                                <span className="text-sm hidden sm:inline">Trang chủ</span>
                            </button>
                            <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-1 hover:bg-gray-50 cursor-pointer transition duration-150">
                                <img className="h-8 w-8 rounded-full" src="https://placehold.co/32x32/1e40af/ffffff?text=NL" alt="Ảnh đại diện" />
                                <span className="text-sm font-medium text-gray-700 hidden md:inline">Xin chào, Nguyễn Đình Lộc</span>
                                <ChevronDownIcon className="w-4 h-4 text-gray-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            
            <div className="px-6 md:px-10">
                <div className="pt-4 pb-2">
                    <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-800 transition duration-150 font-medium text-base" title="Trở về">
                        <ArrowLeftIcon className="w-5 h-5 mr-1" />
                        Trở về
                    </button>
                </div>

                <main className="bg-transparent p-6 md:p-12">
                    <div className="flex flex-col items-center mb-8">
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Danh sách học sinh</h1>
                        <p className="text-3xl md:text-4xl font-extrabold text-blue-600">Kiểm tra 45'</p>
                    </div>

                    <div className="flex flex-wrap justify-center space-x-2 md:space-x-4 mb-10 border-b border-gray-200">
                        {statuses.map(status => (
                            <button
                                key={status.key}
                                onClick={() => setCurrentFilter(status.key)}
                                className={`
                                    transition-all duration-200 py-3 px-4 text-sm md:text-base rounded-t-lg focus:outline-none
                                    ${currentFilter === status.key 
                                        ? 'border-b-4 border-blue-600 font-bold text-blue-800 bg-blue-50/50' 
                                        : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}
                                `}
                            >
                                {status.label} (<span className="font-bold">{statusCounts[status.key] || 0}</span>)
                            </button>
                        ))}
                    </div>

                    {filteredStudents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredStudents.map(student => (
                                <div
                                    key={student.id}
                                    className={`
                                        p-4 rounded-xl shadow-lg flex flex-col justify-between border-l-4 bg-white hover:shadow-xl transition
                                        ${getBorderClass(student.status)}
                                    `}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="truncate mr-4">
                                            <p className="text-lg font-semibold text-gray-800 truncate">{student.name}</p>
                                            <p className="text-xs text-gray-500 mt-0.5">{student.id}</p>
                                        </div>
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${getStatusTagClasses(student.status)}`}>
                                            {getStatusLabel(student.status)}
                                        </span>
                                    </div>
                                    {(student.status === 'submitted' || student.status === 'graded') && (
                                         <button className="mt-4 w-full py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                                             <EyeIcon className="w-4 h-4" />
                                             Xem bài thi
                                         </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 text-gray-500">
                            <FolderIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-xl">Không tìm thấy học sinh nào có trạng thái "{getStatusLabel(currentFilter)}"</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

const ClassroomView: React.FC<ClassroomViewProps> = ({ course, onBackToCourseManagement, onNavigateToSelectMaterial, onNavigateToCreateTest, onNavigateToQuizStudents, onExit, context, quizzes, onAddQuiz, currentDate }) => {
    const [lessons, setLessons] = useState<Lesson[]>(() => {
        const baseLessons: Lesson[] = [
          { id: 1, name: 'Bài 1. Hệ thống kinh, vĩ tuyến và toạ độ địa lí', materialsCount: 8, status: 'Chưa dạy' },
          { id: 3, name: 'Bài 3. Tìm đường đi trên bản đồ', materialsCount: 20, status: 'Chưa dạy' },
          { id: 4, name: 'Bài 4. Xã hội nguyên thuỷ', materialsCount: 10, status: 'Chưa dạy' },
          { id: 5, name: 'Bài 5. Vị trí Trái Đất trong hệ Mặt Trời. Hình dạng, kích thước của Trái Đất', materialsCount: 10, status: 'Chưa dạy' },
        ];

        if (context === '4.1-1' || context === '4.1-4') {
            return [
                ...baseLessons,
                { id: 6, name: 'Bài 6. Lịch sử và Địa lý', materialsCount: 5, status: 'Chưa dạy' }
            ];
        }
        
        return baseLessons;
    });

    const [lockPopup, setLockPopup] = useState<{show: boolean, lessonId: number | string | null}>({ show: false, lessonId: null });
    const [addLessonPopup, setAddLessonPopup] = useState(false);
    const [newLessonTitle, setNewLessonTitle] = useState('');
    const [materialEditor, setMaterialEditor] = useState<{show: boolean, lessonName: string}>({ show: false, lessonName: '' });
    
    const [activeTab, setActiveTab] = useState('Nội dung bài học');
    const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
    const [showUploadPdf, setShowUploadPdf] = useState(false);

    const [quizSearch, setQuizSearch] = useState('');
    const [quizFilter, setQuizFilter] = useState('all');
    const [isQuizFilterOpen, setIsQuizFilterOpen] = useState(false);
    const [quizToDelete, setQuizToDelete] = useState<number | null>(null);

    const filterOptions = [
        { value: 'all', label: 'Tất cả' },
        { value: 'draft', label: 'Bản nháp' },
        { value: 'upcoming', label: 'Chưa diễn ra' },
        { value: 'ongoing', label: 'Đang diễn ra' },
        { value: 'finished', label: 'Đã kết thúc' },
    ];

    const parseDateTime = (dateStr: string, timeStr: string) => {
        try {
            const [day, month, year] = dateStr.split('/').map(Number);
            const [hour, minute] = timeStr.split(':').map(Number);
            return new Date(year, month - 1, day, hour, minute, 0);
        } catch (e) {
            return null;
        }
    };

    const getDisplayStatus = (quiz: any) => {
        if (quiz.status === 'drafting') return 'Bản nháp';
        if (quiz.status === 'approved') {
            const now = currentDate || new Date(); 
            const start = parseDateTime(quiz.examDate, quiz.startTime);
            const end = parseDateTime(quiz.examDate, quiz.endTime);
            if (!start || !end) return 'Lỗi';
            if (now.getTime() < start.getTime()) return 'Chưa diễn ra';
            if (now.getTime() >= start.getTime() && now.getTime() <= end.getTime()) return 'Đang diễn ra';
            return 'Đã kết thúc';
        }
        return 'Lỗi';
    };

    const getStatusClasses = (status: string) => {
        switch (status) {
            case 'Bản nháp': return 'bg-yellow-100 text-yellow-700';
            case 'Chưa diễn ra': return 'bg-gray-200 text-gray-600';
            case 'Đang diễn ra': return 'bg-green-600 text-white font-bold border border-green-700';
            case 'Đã kết thúc': return 'bg-blue-100 text-blue-700';
            default: return 'bg-red-100 text-red-700';
        }
    };

    const filteredQuizzes = useMemo(() => {
        let result = quizzes;
        if (quizFilter !== 'all') {
            if (quizFilter === 'draft') result = result.filter(q => q.status === 'drafting');
            else {
                const target = { 'upcoming': 'Chưa diễn ra', 'ongoing': 'Đang diễn ra', 'finished': 'Đã kết thúc' }[quizFilter];
                if (target) result = result.filter(q => getDisplayStatus(q) === target);
            }
        }
        if (quizSearch.trim()) {
            result = result.filter(q => q.title.toLowerCase().includes(quizSearch.toLowerCase().trim()));
        }
        return result;
    }, [quizzes, quizFilter, quizSearch, currentDate]); 

    const handleDeleteQuiz = () => {
        if (quizToDelete !== null) {
            setQuizToDelete(null);
        }
    };

    useEffect(() => {
      if (context === '4.1-4') {
        setActiveTab('Học sinh');
      } else if (context === '5.1-0' || context === '5.1-3') {
        setActiveTab('Kiểm tra đánh giá thường xuyên');
      }
    }, [context]);

    const handleToggleLock = (lessonId: number | string) => {
      setLockPopup({ show: true, lessonId });
    };

    const confirmToggleLock = () => {
      if (lockPopup.lessonId !== null) {
        setLessons(prev => prev.map(l => {
          if (l.id === lockPopup.lessonId) {
            return { ...l, status: l.status === 'Chưa dạy' ? 'Đã dạy' : 'Chưa dạy' };
          }
          return l;
        }));
      }
      setLockPopup({ show: false, lessonId: null });
    };

    const handleAddLesson = () => {
      if (newLessonTitle.trim()) {
        const newId = Math.max(...lessons.map(l => Number(l.id) || 0)) + 1;
        setLessons([...lessons, {
          id: newId,
          name: newLessonTitle,
          materialsCount: 0,
          status: 'Chưa dạy'
        }]);
        setNewLessonTitle('');
        setAddLessonPopup(false);
      }
    };

    const handleOpenMaterial = (lessonName: string) => {
       setMaterialEditor({ show: true, lessonName });
    };
    
    const handleUploadContinue = () => {
        onAddQuiz();
        setShowUploadPdf(false);
    };

    const students = [
      { id: '792068955353', name: 'Trần Thị Mai Hương', progress: '0/50' },
      { id: '792068955550', name: 'Hoàng Ngọc Thiện', progress: '0/50' },
      { id: '792068955551', name: 'Nguyễn Minh Toàn', progress: '24/50' },
      { id: '792068955489', name: 'Hoàng Thu Hằng', progress: '0/50' },
      { id: '792068955549', name: 'Lê Thanh Tâm', progress: '0/50' },
      { id: '792068955405', name: 'Vũ Thanh Tùng', progress: '0/50' },
      { id: '792068955360', name: 'Lê Văn Hoàng', progress: '0/50' },
      { id: '792068955372', name: 'Phạm Ngọc Ánh', progress: '0/50' },
      { id: '792068955411', name: 'Đỗ Mai Anh', progress: '3/50' },
    ];

    return (
        <div className="min-h-screen bg-white p-6 font-sans relative">
           {materialEditor.show && (
             <MaterialEditorOverlay 
               onClose={() => setMaterialEditor({ show: false, lessonName: '' })} 
               lessonName={materialEditor.lessonName}
             />
           )}
           
           {selectedStudent && (
             <TeacherStudentProgressOverlay 
                onClose={() => setSelectedStudent(null)}
                studentName={selectedStudent}
             />
           )}
           
           {showUploadPdf && <UploadPdfModal onClose={() => setShowUploadPdf(false)} onContinue={handleUploadContinue} />}
           
           {quizToDelete !== null && (
                <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setQuizToDelete(null)}>
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-6 transform transition-all duration-300 scale-100 opacity-100" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="flex-shrink-0 bg-red-100 p-2 rounded-full">
                                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.3 17c-.77 1.333.192 3 1.732 3z"></path></svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900">Xác nhận xoá bài kiểm tra</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">
                            Bạn có chắc chắn muốn xoá bài kiểm tra nháp này không? Hành động này không thể hoàn tác.
                        </p>
                        <div className="flex justify-end space-x-3">
                            <button 
                                onClick={() => setQuizToDelete(null)} 
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition duration-150"
                            >
                                Hủy
                            </button>
                            <button 
                                onClick={handleDeleteQuiz} 
                                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-md transition duration-150"
                            >
                                Xác nhận Xoá
                            </button>
                        </div>
                    </div>
                </div>
           )}

           {lockPopup.show && (
             <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
               <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full mx-4 text-center animate-fade-in">
                 <div className="w-16 h-16 rounded-full border-2 border-orange-200 flex items-center justify-center mx-auto mb-4">
                   <span className="text-orange-400 text-3xl font-bold">!</span>
                 </div>
                 <p className="text-slate-700 text-lg font-medium mb-6">Bạn có đồng ý mở bài học này không</p>
                 <div className="flex gap-3 justify-center">
                   <button 
                     onClick={confirmToggleLock}
                     className="px-6 py-2 bg-[#2F80ED] hover:bg-blue-600 text-white rounded font-medium min-w-[80px] transition-colors"
                   >
                     Có
                   </button>
                   <button 
                     onClick={() => setLockPopup({ show: false, lessonId: null })}
                     className="px-6 py-2 bg-[#DC3545] hover:bg-red-600 text-white rounded font-medium min-w-[80px] transition-colors"
                   >
                     Không
                   </button>
                 </div>
               </div>
             </div>
           )}

           {addLessonPopup && (
             <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
               <div className="bg-white rounded shadow-xl w-full max-w-2xl mx-4 animate-fade-in overflow-hidden">
                 <div className="bg-[#5850EC] px-6 py-4 flex justify-between items-center">
                   <h3 className="text-white font-bold text-lg">Đề mục</h3>
                 </div>
                 <div className="p-6">
                   <label className="block text-red-500 text-sm font-medium mb-2">Tiêu đề ( Bắt buộc )</label>
                   <input 
                      type="text" 
                      value={newLessonTitle}
                      onChange={(e) => setNewLessonTitle(e.target.value)}
                      placeholder="Bấm vào đây để nhập"
                      className="w-full border border-slate-300 rounded px-4 py-2 text-slate-700 focus:outline-none focus:border-blue-500 mb-2"
                   />
                   <div className="text-right text-slate-400 text-xs">0 / 200</div>
                 </div>
                 <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3">
                    <button 
                      onClick={handleAddLesson}
                      className="px-6 py-2 bg-[#5850EC] hover:bg-[#4338ca] text-white rounded font-medium transition-colors"
                    >
                      Lưu
                    </button>
                    <button 
                      onClick={() => setAddLessonPopup(false)}
                      className="px-6 py-2 bg-[#10B981] hover:bg-emerald-600 text-white rounded font-medium transition-colors"
                    >
                      Đóng
                    </button>
                 </div>
               </div>
             </div>
           )}

            <div className="flex flex-wrap gap-3 mb-6">
                <button 
                    onClick={onBackToCourseManagement}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg shadow-sm border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all font-medium text-sm"
                >
                    <ArrowLeftIcon className="w-4 h-4" />
                    Quay lại trang trước
                </button>
                
                <button 
                    onClick={onExit}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg shadow-sm border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all font-medium text-sm"
                >
                    <WorkflowIcon className="w-4 h-4" />
                    Quay lại bài trình bày
                </button>
            </div>
    
           <h1 className="text-2xl font-bold text-slate-900 mb-6">
              Lớp: {course.classTag}-{course.title}
           </h1>
    
           <div className="border-b border-slate-200 mb-8">
              <div className="flex gap-8 overflow-x-auto">
                 {['Sách điện tử', 'Nội dung bài học', 'Kiểm tra đánh giá thường xuyên', 'Học sinh'].map(tab => (
                    <button
                       key={tab}
                       onClick={() => setActiveTab(tab)}
                       className={`pb-3 text-sm font-medium transition-all whitespace-nowrap ${
                          activeTab === tab
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-slate-600 hover:text-slate-900'
                       }`}
                    >
                       {tab}
                    </button>
                 ))}
              </div>
           </div>
    
           {activeTab === 'Nội dung bài học' && (
             <div className="bg-white rounded-xl shadow-[0_0_10px_rgba(0,0,0,0.05)] border border-slate-100 p-8 min-h-[400px]">
                 <div className="flex justify-center mb-8">
                    <button 
                      onClick={() => setAddLessonPopup(true)}
                      className="bg-[#5850EC] hover:bg-[#4338ca] text-white font-medium px-6 py-2.5 rounded-lg shadow-sm transition-colors"
                    >
                       Thêm bài học
                    </button>
                 </div>
      
                 <div className="space-y-0 divide-y divide-slate-100 border-t border-slate-100">
                    {lessons.map(lesson => (
                       <div key={lesson.id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-slate-50 px-4 -mx-4 transition-colors group">
                          <div className="mb-2 sm:mb-0">
                             <h3 className="text-slate-800 font-medium mb-2 text-[15px]">{lesson.name}</h3>
                             <button 
                               onClick={() => handleOpenMaterial(lesson.name)}
                               className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#10B981] text-white hover:bg-emerald-600 transition-colors"
                             >
                                Soạn học liệu : {lesson.materialsCount}
                             </button>
                          </div>
                          <div className="flex items-center gap-4 self-end sm:self-auto">
                             <button 
                                onClick={() => handleToggleLock(lesson.id)}
                                className={`flex items-center gap-1 text-sm font-medium transition-colors ${lesson.status === 'Đã dạy' ? 'text-blue-600' : 'text-slate-500'}`}
                              >
                                {lesson.status === 'Đã dạy' ? <LockOpenIcon className="w-4 h-4" /> : <LockIcon className="w-4 h-4" />}
                                <span>{lesson.status}</span>
                             </button>
                             <button className="p-1 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
                                <MoreVerticalIcon className="w-5 h-5" />
                             </button>
                          </div>
                       </div>
                    ))}
                 </div>
             </div>
           )}
           
           {activeTab === 'Kiểm tra đánh giá thường xuyên' && (
              <div className="bg-white min-h-[500px] p-4 sm:p-6">
                 <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 space-y-4 md:space-y-0">
                    <div className="flex items-center space-x-3">
                        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">Danh sách các bài kiểm tra</h2>
                        <span className="bg-gray-200 text-gray-700 text-sm sm:text-base font-semibold px-3 py-1 rounded-full">
                            {filteredQuizzes.length}
                        </span>
                    </div>
                    <div className="flex gap-3">
                        <button 
                            onClick={() => setShowUploadPdf(true)}
                            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow-md transition duration-150 text-sm md:text-base"
                        >
                            <PlusIcon className="w-5 h-5 mr-1" />
                            Thêm bài kiểm tra bằng AI
                        </button>
                        <button 
                            onClick={onNavigateToCreateTest}
                            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow-md transition duration-150 text-sm md:text-base"
                        >
                            <PlusIcon className="w-5 h-5 mr-1" />
                            Thêm bài kiểm tra
                        </button>
                    </div>
                 </div>

                 <div className="mb-8 flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
                    <div className="relative flex-grow">
                        <input
                            type="text"
                            value={quizSearch}
                            onChange={(e) => setQuizSearch(e.target.value)}
                            placeholder="Tìm kiếm theo tiêu đề bài kiểm tra..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon className="w-5 h-5 text-gray-400" />
                        </div>
                    </div>
                    <div className="relative w-full md:w-40 flex-shrink-0">
                        <button
                            onClick={() => setIsQuizFilterOpen(!isQuizFilterOpen)}
                            className="w-full flex justify-between items-center bg-white border border-gray-300 rounded-lg shadow-sm py-2 px-4 text-sm font-medium text-gray-700 hover:bg-gray-100 transition duration-150"
                        >
                            <span>{filterOptions.find(o => o.value === quizFilter)?.label}</span>
                            <ChevronDownIcon className="-mr-1 h-5 w-5 text-gray-400" />
                        </button>
                        {isQuizFilterOpen && (
                            <div className="absolute right-0 md:left-0 mt-2 w-full md:w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
                                <div className="py-1">
                                    {filterOptions.map(option => (
                                        <button
                                            key={option.value}
                                            onClick={() => { setQuizFilter(option.value); setIsQuizFilterOpen(false); }}
                                            className={`block w-full text-left px-4 py-2 text-sm transition duration-100 ${quizFilter === option.value ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                 </div>

                 <div className="space-y-4">
                    {filteredQuizzes.map(quiz => (
                        <div key={quiz.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 sm:p-6">
                            <div className="flex flex-col md:flex-row w-full justify-between">
                                <div className="flex-grow pr-0 md:pr-4 mb-4 md:mb-0">
                                    <div className="flex items-start space-x-3 mb-3">
                                        <h3 className="text-lg sm:text-xl font-bold text-gray-800 leading-snug">{quiz.title}</h3>
                                        <p className={`text-xs font-semibold rounded-full px-3 py-1 flex-shrink-0 mt-0.5 ${getStatusClasses(getDisplayStatus(quiz))}`}>
                                            {getDisplayStatus(quiz)}
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-2 lg:flex gap-y-2 lg:gap-x-6 text-sm text-gray-600">
                                        <p className="flex items-center whitespace-nowrap"><span className="hidden lg:inline">Ngày kiểm tra:</span> <span className="font-semibold ml-1 text-gray-700">{quiz.examDate}</span></p>
                                        <p className="flex items-center whitespace-nowrap">Bắt đầu: <span className="font-semibold ml-1 text-gray-700">{quiz.startTime}</span></p>
                                        <p className="flex items-center whitespace-nowrap">Kết thúc: <span className="font-semibold ml-1 text-gray-700">{quiz.endTime}</span></p>
                                        <p className="flex items-center whitespace-nowrap">Thời gian: <span className="font-semibold ml-1 text-gray-700">{quiz.duration} phút</span></p>
                                    </div>
                                </div>
                                <div className="flex-shrink-0 flex flex-col items-start md:items-end space-y-2 md:space-y-3 pt-0 md:pt-1 border-t md:border-t-0 pt-4 md:pt-0 mt-4 md:mt-0">
                                     <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                                         <button className="text-sm font-medium text-blue-600 hover:text-blue-800 py-1 px-2 rounded-lg hover:bg-blue-50 transition duration-150 whitespace-nowrap">Xem chi tiết đề kiểm tra</button>
                                         <button 
                                            onClick={() => onNavigateToQuizStudents(quiz.id)}
                                            className="text-xs sm:text-sm font-medium py-1 px-2 rounded-lg transition duration-150 whitespace-nowrap flex items-center justify-center sm:justify-start bg-blue-50 text-blue-700 border border-blue-300 hover:bg-blue-100 shadow-sm"
                                         >
                                             <UsersIcon className="w-4 h-4 mr-1" />
                                             {quiz.studentCount} / {quiz.totalStudents} đang làm bài
                                         </button>
                                     </div>
                                     {quiz.status === 'drafting' && (
                                         <button onClick={() => setQuizToDelete(quiz.id)} className="text-sm font-medium text-red-600 hover:text-red-800 py-1 px-2 rounded-lg hover:bg-red-50 transition duration-150 whitespace-nowrap mt-2 sm:mt-0 flex items-center">
                                             <TrashIcon className="w-4 h-4 inline-block mr-1" /> Xoá
                                         </button>
                                     )}
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredQuizzes.length === 0 && (
                        <div className="text-center py-12 bg-white rounded-xl shadow-lg border border-gray-200">
                            <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                            <p className="mt-2 text-lg font-medium text-gray-900">Không có bài kiểm tra nào</p>
                            <p className="mt-1 text-sm text-gray-500">Hãy thử điều chỉnh bộ lọc hoặc thêm bài kiểm tra mới.</p>
                        </div>
                    )}
                 </div>
              </div>
           )}
           
           {activeTab === 'Học sinh' && (
             <div className="space-y-6">
                <h2 className="text-xl font-bold text-slate-800">Học sinh</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {students.map(student => (
                    <div key={student.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                       <div className="mb-4">
                         <h3 className="font-bold text-slate-800">{student.name}</h3>
                         <p className="text-sm text-slate-500">{student.id}</p>
                       </div>
                       <button 
                          onClick={() => setSelectedStudent(student.name)}
                          className="bg-orange-100 hover:bg-orange-200 text-orange-800 text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
                       >
                          Học liệu đã hoàn thành: {student.progress}
                       </button>
                    </div>
                  ))}
                </div>
             </div>
           )}

        </div>
    );
};

export const SampleScreen: React.FC<SampleScreenProps> = ({ onBack, initialView = 'main', context }) => {
  const [subView, setSubView] = useState<'main' | 'course_management' | 'classroom' | 'student_dashboard' | 'student_subject_detail' | 'create_test' | 'student_exam_list' | 'quiz_student_list'>(() => {
      if (context === '4.1-2' || context === '4.1-3') return 'student_dashboard';
      if (context === '4.1-4') return 'classroom';
      if (context === '5.1-0') return 'classroom';
      if (context === '5.1-1') return 'student_dashboard';
      if (context === '5.1-2') return 'student_exam_list';
      if (context === '5.1-3') return 'classroom'; 
      return initialView;
  });
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const [quizzes, setQuizzes] = useState(() => {
      const now = new Date();
      const todayStr = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
      return [
            { id: 1, title: 'Kiểm tra Toán 15 phút', examDate: todayStr, startTime: '13:00', endTime: '13:15', duration: 15, status: 'approved', studentCount: 35, totalStudents: 40 },
            { id: 2, title: 'Bài kiểm tra 45 phút', examDate: todayStr, startTime: '09:00', endTime: '09:45', duration: 45, status: 'approved', studentCount: 32, totalStudents: 32 },
            { id: 3, title: 'Kiểm tra 45 phút Chương 3', examDate: todayStr, startTime: '18:00', endTime: '18:45', duration: 45, status: 'approved', studentCount: 0, totalStudents: 45 },
            { id: 4, title: 'Bài kiểm tra nháp Kỹ năng Nghe', examDate: todayStr, startTime: '19:00', endTime: '19:15', duration: 15, status: 'drafting', studentCount: 0, totalStudents: 40 },
            { id: 5, title: 'Bài kiểm tra 1 tiết', examDate: '10/10/2025', startTime: '14:00', endTime: '15:00', duration: 60, status: 'approved', studentCount: 30, totalStudents: 30 },
      ];
  });

  const GRADING_QUIZZES = useMemo(() => [
      { 
          id: 2024, 
          title: 'Kiểm tra Lịch Sử - 45 phút', 
          examDate: '11/11/2025', 
          startTime: '09:15', 
          endTime: '10:45', 
          duration: 45, 
          status: 'approved', 
          studentCount: 38, 
          totalStudents: 45 
      },
      { 
          id: 2025, 
          title: 'Kiểm tra 15 phút (Lấy điểm miệng)', 
          examDate: '05/11/2025', 
          startTime: '08:00', 
          endTime: '08:15', 
          duration: 15, 
          status: 'approved', 
          studentCount: 45, 
          totalStudents: 45 
      }
  ], []);

  const handleAddDemoQuiz = () => {
        const now = new Date();
        const dateStr = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
        const start = new Date(now.getTime() - 15 * 60000);
        const end = new Date(now.getTime() + 30 * 60000);
        const startTime = `${start.getHours().toString().padStart(2, '0')}:${start.getMinutes().toString().padStart(2, '0')}`;
        const endTime = `${end.getHours().toString().padStart(2, '0')}:${end.getMinutes().toString().padStart(2, '0')}`;

        const newQuiz = {
            id: Math.max(...quizzes.map(q => q.id)) + 1,
            title: 'Kiểm tra Lịch sử - 45 phút',
            examDate: dateStr,
            startTime: startTime,
            endTime: endTime,
            duration: 45,
            status: 'approved',
            studentCount: 0,
            totalStudents: 45
        };
        setQuizzes([newQuiz, ...quizzes]);
  };

  const handleCreateTestSave = () => {
      handleAddDemoQuiz();
      setSubView('classroom');
  };

  useEffect(() => {
     if (initialView === 'classroom' && !selectedCourse) {
         setSelectedCourse({
             classTag: '6A10',
             title: 'Lịch sử và Địa lí',
             studentCount: 11,
             color: 'bg-blue-500',
             gradient: 'bg-gradient-to-br from-blue-500 to-blue-600'
         });
     }
  }, [initialView, selectedCourse]);
  
  useEffect(() => {
    if ((context === '4.1-4' || context === '5.1-0' || context === '5.1-3') && !selectedCourse) {
       setSelectedCourse({
           classTag: '6A10',
           title: 'Lịch sử và Địa lí',
           studentCount: 11, 
           color: 'bg-blue-500',
           gradient: 'bg-gradient-to-br from-blue-500 to-blue-600'
       });
    }
  }, [context, selectedCourse]);

  useEffect(() => {
      if (context === '4.1-2' || context === '4.1-3') {
          setSubView('student_dashboard');
      } else if (context === '4.1-4' || context === '5.1-0' || context === '5.1-3') {
          setSubView('classroom');
      } else if (context === '5.1-1') {
          setSubView('student_dashboard');
      } else if (context === '5.1-2') {
          setSubView('student_exam_list');
      }
  }, [context]);


  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setSubView('classroom');
  };

  const handleBackToCourseManagement = () => {
    setSubView('course_management');
    setSelectedCourse(null);
  };
  
  const handleBackToMain = () => {
    setSubView('main');
    setSelectedCourse(null);
  }

  const handleNavigateToSelectMaterial = () => {
  };

  const renderNavButtons = () => {
    let backAction;
    if (subView === 'course_management') {
      backAction = handleBackToMain;
    } else {
        backAction = onBack; 
    }

    return (
      <>
        <button 
          onClick={backAction} 
          className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0057B8]"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          Quay lại bước trước
        </button>
        <button 
          onClick={onBack} 
          className="inline-flex items-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#0057B8] hover:bg-[#004a9e] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0057B8]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
          Quay lại quy trình
        </button>
      </>
    );
  };

  const getHeader = () => {
    switch (subView) {
        case 'classroom':
        case 'course_management':
        case 'main':
        case 'student_dashboard':
        case 'student_subject_detail':
        case 'create_test':
        case 'student_exam_list':
        case 'quiz_student_list':
            return null; 
        default:
            return <DefaultHeader />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
       {getHeader()}
      
      {subView !== 'classroom' && subView !== 'main' && subView !== 'course_management' && subView !== 'student_dashboard' && subView !== 'student_subject_detail' && subView !== 'create_test' && subView !== 'student_exam_list' && subView !== 'quiz_student_list' && (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex items-center gap-4">
            {renderNavButtons()}
        </div>
      )}

      {subView === 'main' ? (
          <MainSampleView onNavigateToCourseManagement={() => setSubView('course_management')} onBack={onBack} />
      ) : (
        <main className="w-full pb-8">
            {subView === 'course_management' && (
                <div className="container mx-auto px-0 sm:px-0 lg:px-0">
                     <CourseManagementView onSelectCourse={handleSelectCourse} onBackToMain={handleBackToMain} onExit={onBack} />
                </div>
            )}
            {subView === 'classroom' && selectedCourse && (
                <div className="container mx-auto px-0 sm:px-0 lg:px-0">
                    <ClassroomView 
                      course={selectedCourse} 
                      onBackToCourseManagement={handleBackToCourseManagement} 
                      onNavigateToSelectMaterial={handleNavigateToSelectMaterial}
                      onNavigateToCreateTest={() => setSubView('create_test')}
                      onNavigateToQuizStudents={(quizId) => {
                          setSubView('quiz_student_list');
                      }}
                      onExit={onBack}
                      context={context}
                      quizzes={context === '5.1-3' ? GRADING_QUIZZES : quizzes}
                      onAddQuiz={handleAddDemoQuiz}
                      currentDate={context === '5.1-3' ? new Date('2025-11-11T10:00:00') : null}
                    />
                </div>
            )}
            {subView === 'create_test' && (
                <CreateTestView onBack={() => setSubView('classroom')} onSave={handleCreateTestSave} />
            )}
            {subView === 'student_dashboard' && (
                <StudentDashboardView 
                    onBack={onBack} 
                    onNavigateToSubject={(subject) => {
                        if (subject === 'History') setSubView('student_subject_detail');
                    }}
                />
            )}
            {subView === 'student_subject_detail' && (
                <StudentSubjectDetailView 
                    onBackToDashboard={() => setSubView('student_dashboard')}
                    onExit={onBack}
                />
            )}
            {subView === 'student_exam_list' && (
                <StudentExamListView onBack={onBack} />
            )}
            {subView === 'quiz_student_list' && (
                <QuizStudentListView onBack={() => setSubView('classroom')} />
            )}
        </main>
      )}
    </div>
  );
};
