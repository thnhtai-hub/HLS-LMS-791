
import { SectionData, Role } from './types';

export const GUIDE_DATA: SectionData[] = [
  {
    id: 'section-1',
    phase: '',
    task: 'Chuẩn bị hệ thống',
    steps: [
      {
        id: '1.1',
        title: '1.1. Đồng bộ CSDL ngành',
        description: '',
        performers: [Role.ADMIN],
        why: 'Đảm bảo dữ liệu người dùng và cấu trúc tổ chức trong LMS luôn chính xác và cập nhật theo nguồn dữ liệu gốc, giảm thiểu sai sót do nhập liệu thủ công.',
        note: 'Cần kiểm tra kết nối tới CSDL ngành. Sau khi đồng bộ, cần kiểm tra lại dữ liệu để đảm bảo tính toàn vẹn.\nPhải đăng nhập đúng tài khoản admin để liên kết dữ liệu'
      },
      {
        id: '1.2',
        title: '1.2. Phân quyền tài khoản',
        description: '',
        performers: [Role.ADMIN],
        why: 'Admin cần phân quyền cho Ai là người có trách nhiệm duyệt học liệu',
        note: ''
      }
    ]
  },
  {
    id: 'section-2',
    phase: '',
    task: 'Đăng nhập và định danh tài khoản',
    steps: [
       {
        id: '2.1',
        title: '',
        description: 'Hệ thống hỗ trợ đăng nhập bằng các cách sau:\n1. Đăng nhập bằng tài khoản Sở giáo dục\n2. Đăng nhập bằng Google\n3. Đăng nhập bằng Facebook\n4. Đăng nhập bằng Email\n5. Đăng nhập bằng SĐT',
        performers: [Role.GIANG_VIEN, Role.HOC_SINH, Role.PHU_HUYNH],
        why: 'Phải đăng nhập thì mới thấy dữ liệu liên quan đến trường, lớp của mình. Cũng như thực hiện việc dạy và học',
        note: 'Nếu đăng nhập bằng google, facebook, email, SĐT => Cần phải khai báo các thông tin cần thiết như (Tên, lớp, ngày sinh, Số CCCD....) để hệ thống nhận diện được tài khoản google, facebook...này là của ai. Định danh thành công thì mới có thể thấy được dữ liệu về trường, lớp của mình'
      }
    ]
  },
  {
    id: 'section-3',
    phase: 'Chuẩn bị kho học liệu',
    task: 'Nguyên liệu cho việc giảng dạy',
    highlightedTaskWords: [],
    steps: [
       {
        id: '3.1',
        title: '3.1. Thư viện số (Kho học liệu có\u00A0sẵn)',
        description: '',
        performers: [],
        why: 'Tận dụng nguồn tài nguyên học liệu phong phú, đã được kiểm duyệt sẵn có để tiết kiệm thời gian cho giáo viên và cung cấp cho học sinh nhiều góc nhìn đa dạng về một chủ đề.',
        note: '',
        actionButton: {
          text: 'Xem thư viện số',
          url: 'https://hoccungai.vn/hoclieuso'
        }
      },
      {
        id: '3.2',
        title: '3.2. Kho học liệu của trường (Do Thầy Cô biên soạn)',
        description: '',
        performers: [Role.GIANG_VIEN],
        why: 'Hỗ trợ Thầy Cô tự soạn học liệu theo mong muốn của cá nhân mình.\nĐáp ứng được quyết định 791 về học liệu số',
        note: '',
        actionButton: {
          text: 'Xem quyết định 791',
          url: 'https://drive.google.com/file/d/1Ts-nuqWJJz2TS9hE8zz4r3w-jOf1ORnS/view?usp=sharing'
        },
        additionalButtons: [
          {
            text: 'Xem học liệu số',
            url: 'https://hoclieu.hoccungai.vn/home'
          }
        ]
      }
    ]
  },
  {
    id: 'section-4',
    phase: '',
    task: 'Giáo viên dạy học cho lớp mình phụ trách',
    steps: [
      {
        id: '4.1',
        title: 'Quy trình giảng dạy trên lớp',
        description: 'Click vào từng bước bên dưới để xem chi tiết vai trò và những điểm cần lưu ý.',
        performers: [Role.GIANG_VIEN],
        why: 'Tổ chức quá trình giảng dạy và học tập một cách có hệ thống, giúp học sinh tiếp thu kiến thức hiệu quả và cho phép giáo viên theo dõi tiến độ.',
        note: 'Đảm bảo học liệu được chuẩn bị kỹ lưỡng và các bài tập phù hợp với mục tiêu bài học.',
        detailedSubSteps: [
          {
            title: 'Giáo viên xem danh sách lớp mình phụ trách',
            performers: [Role.GIANG_VIEN],
            why: 'Giúp giáo viên nắm bắt chính xác các lớp được phân công giảng dạy, sĩ số lớp và thông tin học sinh để chuẩn bị kế hoạch dạy học phù hợp.',
            note: 'Giáo viên cần kiểm tra kỹ danh sách lớp và báo cáo ngay nếu có sai sót trong phân công chuyên môn.',
            demoUrl: 'https://drive.google.com/file/d/1ZmeqShHKL0uclBWhIzpWaUu5irNZruo_/view?usp=sharing'
          },
          {
            title: 'Giáo viên tạo nội dung khóa học (mục lục bài học)',
            performers: [Role.GIANG_VIEN],
            why: 'Xây dựng một khung chương trình rõ ràng giúp cả giáo viên và học sinh nắm bắt được lộ trình học tập tổng thể.',
            note: 'Mục lục cần được sắp xếp logic, từ tổng quan đến chi tiết, và nên có mô tả ngắn gọn cho mỗi chương/bài học.',
            demoUrl: 'https://drive.google.com/file/d/1XDW5hcD28L1UhB7HtIM3pvhHyzPZuRsY/view?usp=sharing'
          },
          {
            title: 'Trong mỗi bài học => Giáo viên soạn và giao học liệu, bài tập cho học sinh.',
            performers: [Role.GIANG_VIEN, Role.TRO_GIANG],
            why: 'Cung cấp tài nguyên học tập đa dạng và các hoạt động thực hành giúp học sinh hiểu sâu và ghi nhớ kiến thức lâu hơn.',
            note: 'Kết hợp nhiều loại học liệu (văn bản, video, slide) và dạng bài tập (trắc nghiệm, tự luận) để tăng tính tương tác và phù hợp với nhiều phong cách học.',
            demoUrl: 'https://drive.google.com/file/d/1PsO1fflu9Us7WgITQOtsMHv_P66xGSVh/view?usp=sharing'
          },
          {
            title: 'Học sinh nhận được học liệu, bài tập mà giáo viên giao',
            performers: [Role.GIANG_VIEN],
            why: 'Đảm bảo học sinh có thể truy cập tài liệu học tập một cách dễ dàng và đúng thời điểm là điều kiện tiên quyết cho việc tự học.',
            note: 'Giáo viên cần kiểm tra và chắc chắn rằng tất cả học sinh trong lớp đều đã nhận được thông báo và truy cập được vào tài liệu.',
            demoUrl: 'https://drive.google.com/file/d/1erO_5BFrtKrE8ISzOVfTrP1foqHg4sum/view?usp=sharing'
          },
          {
            title: 'Học sinh thực hiện học bài, làm bài',
            performers: [Role.GIANG_VIEN],
            why: 'Quá trình tự học và làm bài tập giúp học sinh củng cố kiến thức và phát triển kỹ năng giải quyết vấn đề.',
            note: 'Giáo viên nên đặt ra thời hạn hợp lý và có các kênh hỗ trợ (diễn đàn, chat) để giải đáp thắc mắc của học sinh khi cần.',
            demoUrl: 'https://drive.google.com/file/d/1m4fp2Wt9VLXn21yhydBr-i2iPyv1bm-j/view?usp=sharing'
          },
          {
            title: 'Giáo viên xem được thống kê tình hình học tập của học sinh',
            performers: [Role.GIANG_VIEN, Role.QUAN_TRI],
            why: 'Việc theo dõi tiến độ giúp giáo viên nắm bắt được tình hình học tập chung của lớp và của từng cá nhân, từ đó có sự can thiệp, hỗ trợ kịp thời.',
            note: 'Sử dụng các báo cáo, thống kê của hệ thống LMS để đánh giá mức độ hoàn thành bài tập, kết quả kiểm tra và mức độ tham gia của học sinh.',
            demoUrl: 'https://drive.google.com/file/d/1aXH2BIjJ5Lfy4v4gXgW8gEoBD1gq0tZ5/view?usp=sharing'
          }
        ]
      }
    ]
  },
  {
    id: 'section-5',
    phase: '',
    task: 'Giáo viên cho kiểm tra đánh giá thường xuyên',
    steps: [
      {
        id: '5.1',
        title: 'Quy trình kiểm tra và đánh giá',
        description: 'Click vào từng bước bên dưới để xem chi tiết vai trò và những điểm cần lưu ý.',
        performers: [Role.GIANG_VIEN],
        why: 'Đo lường mức độ hiểu bài của học sinh, cung cấp phản hồi kịp thời và là cơ sở để điều chỉnh phương pháp giảng dạy.',
        note: 'Câu hỏi kiểm tra cần rõ ràng, bám sát nội dung đã học và có hướng dẫn làm bài cụ thể.',
        detailedSubSteps: [
          {
            title: 'Giáo viên soạn đề kiểm tra đánh giá thường xuyên',
            performers: [Role.GIANG_VIEN],
            why: 'Tạo ra các bài kiểm tra chất lượng để đánh giá chính xác kiến thức và kỹ năng của học sinh theo mục tiêu bài học.',
            note: 'Sử dụng ngân hàng câu hỏi, thiết lập các quy tắc như thời gian làm bài, số lần thử, và xáo trộn câu hỏi để đảm bảo tính toàn vẹn.',
            demoUrl: 'https://drive.google.com/file/d/14F8wRvvMY9n0WT44_8UBhY05tuduGHNu/view?usp=sharing'
          },
          {
            title: 'Học sinh nhận được bài kiểm tra',
            performers: [Role.GIANG_VIEN],
            why: 'Học sinh cần được thông báo và truy cập bài kiểm tra một cách thuận tiện để tham gia đánh giá đúng hạn.',
            note: 'Giáo viên nên thông báo lịch kiểm tra trước, hướng dẫn rõ ràng cách thức làm bài và các yêu cầu kỹ thuật (nếu có).',
            demoUrl: 'https://drive.google.com/file/d/10_As5-oWhd4DhlQcz55UVCfxWOW8NWpR/view?usp=sharing'
          },
          {
            title: 'Học sinh tiến hành làm bài',
            performers: [Role.GIANG_VIEN],
            why: 'Là hoạt động chính để học sinh thể hiện kiến thức đã học và để giáo viên thu thập dữ liệu đánh giá.',
            note: 'Hệ thống cần đảm bảo hoạt động ổn định trong quá trình học sinh làm bài. Giáo viên nên có phương án dự phòng cho các sự cố kỹ thuật.',
            demoUrl: 'https://drive.google.com/file/d/1C08jyLowLY7tFCS7MvnyFf7VIHYHrl0S/view?usp=sharing'
          },
          {
            title: 'Giáo viên xem tình hình nộp bài, chấm điểm',
            performers: [Role.GIANG_VIEN, Role.TRO_GIANG],
            why: 'Theo dõi quá trình nộp bài và thực hiện chấm điểm giúp giáo viên quản lý tiến độ đánh giá và chuẩn bị phản hồi cho học sinh.',
            note: 'Đối với bài tự luận, cần có barem chấm điểm rõ ràng. Tận dụng tính năng chấm điểm tự động của LMS cho câu hỏi trắc nghiệm để tiết kiệm thời gian.',
            demoUrl: 'https://drive.google.com/file/d/11n99k8BqdS_PApJr45nuxmXUMRkJJRly/view?usp=sharing'
          },
          {
            title: 'Học sinh nhận kết quả kiểm tra',
            performers: [Role.GIANG_VIEN],
            why: 'Cung cấp phản hồi kịp thời về kết quả giúp học sinh biết được điểm mạnh, điểm yếu và có kế hoạch cải thiện.',
            note: 'Ngoài điểm số, giáo viên nên cung cấp thêm nhận xét chi tiết, giải thích đáp án hoặc các lỗi sai thường gặp để học sinh rút kinh nghiệm.',
            demoUrl: 'https://drive.google.com/file/d/1Xu1vHLT1Tr8-HRk550UShkXoh2CUjULm/view?usp=sharing'
          }
        ]
      }
    ]
  }
];
