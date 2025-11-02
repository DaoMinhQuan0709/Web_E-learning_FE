// Mock data cho danh sách khóa học
const courses = [
  {
    id: 1,
    image: "https://codelearn.io/Upload/Marketing/lap-trinh-cpp.png",
    title: "Lập trình C++ cơ bản",
    description:
      "Khóa học giúp bạn nắm vững cú pháp, cấu trúc điều khiển và hàm trong C++.",
    level: "Cơ bản",
    tag: "Lập trình cơ sở",
  },
  {
    id: 2,
    image: "https://codelearn.io/Upload/Marketing/lap-trinh-python.png",
    title: "Lập trình Python nâng cao",
    description:
      "Tìm hiểu hướng đối tượng, xử lý file và module trong Python.",
    level: "Nâng cao",
    tag: "Lập trình nâng cao",
  },
  {
    id: 3,
    image: "https://codelearn.io/Upload/Marketing/thuat-toan.png",
    title: "Thuật toán cơ bản",
    description:
      "Làm quen với các thuật toán sắp xếp, tìm kiếm và đệ quy.",
    level: "Trung cấp",
    tag: "Thuật toán",
  },
  {
    id: 4,
    image: "https://codelearn.io/Upload/Marketing/thuat-toan-nang-cao.png",
    title: "Thuật toán nâng cao",
    description:
      "Khóa học chuyên sâu về đồ thị, quy hoạch động và kỹ thuật tối ưu.",
    level: "Nâng cao",
    tag: "Thuật toán",
  },
  {
    id: 5,
    image: "https://codelearn.io/Upload/Marketing/nhap-mon-cs.png",
    title: "Kiến thức cơ sở ngành CNTT",
    description:
      "Giới thiệu khái niệm cơ bản về máy tính, phần mềm và hệ thống thông tin.",
    level: "Cơ bản",
    tag: "Kiến thức cơ sở",
  },
  {
    id: 6,
    image: "https://codelearn.io/Upload/Marketing/lap-trinh-java.png",
    title: "Lập trình Java cơ bản",
    description:
      "Hiểu các khái niệm hướng đối tượng và cấu trúc điều khiển trong Java.",
    level: "Cơ bản",
    tag: "Lập trình cơ sở",
  },
  {
    id: 7,
    image: "https://codelearn.io/Upload/Marketing/giai-quyet-van-de.png",
    title: "Giải quyết vấn đề bằng lập trình",
    description:
      "Khóa học hướng dẫn cách phân tích và giải quyết bài toán bằng tư duy lập trình.",
    level: "Trung cấp",
    tag: "Giải quyết vấn đề",
  },
  {
    id: 8,
    image: "https://codelearn.io/Upload/Marketing/cau-truc-du-lieu.png",
    title: "Cấu trúc dữ liệu & Giải thuật",
    description:
      "Tìm hiểu stack, queue, linked list, tree và các giải thuật cơ bản.",
    level: "Trung cấp",
    tag: "Thuật toán",
  },
  {
    id: 9,
    image: "https://codelearn.io/Upload/Marketing/ky-nang-nang-cao.png",
    title: "Kỹ năng lập trình nâng cao",
    description:
      "Khóa học giúp bạn rèn luyện kỹ năng viết mã sạch, tối ưu và hiệu quả.",
    level: "Nâng cao",
    tag: "Kỹ năng nâng cao",
  },
  {
    id: 10,
    image: "https://codelearn.io/Upload/Marketing/html-css.png",
    title: "Thiết kế web với HTML & CSS",
    description:
      "Xây dựng giao diện web chuyên nghiệp với HTML, CSS và Flexbox.",
    level: "Cơ bản",
    tag: "Kiến thức khác",
  },
  {
    id: 11,
    image: "https://codelearn.io/Upload/Marketing/javascript.png",
    title: "Lập trình JavaScript",
    description:
      "Khóa học giúp bạn tạo các trang web tương tác bằng ngôn ngữ JavaScript.",
    level: "Cơ bản",
    tag: "Lập trình cơ sở",
  },
  {
    id: 12,
    image: "https://codelearn.io/Upload/Marketing/react.png",
    title: "Xây dựng ứng dụng web với ReactJS",
    description:
      "Học cách phát triển SPA hiện đại bằng thư viện ReactJS phổ biến.",
    level: "Nâng cao",
    tag: "Lập trình nâng cao",
  },
  {
    id: 13,
    image: "https://codelearn.io/Upload/Marketing/git.png",
    title: "Quản lý mã nguồn với Git & GitHub",
    description:
      "Nắm vững cách làm việc nhóm và quản lý phiên bản mã nguồn.",
    level: "Cơ bản",
    tag: "Kỹ năng nâng cao",
  },
  {
    id: 14,
    image: "https://codelearn.io/Upload/Marketing/sql.png",
    title: "Cơ sở dữ liệu SQL",
    description:
      "Hiểu về truy vấn, bảng và cách tối ưu hóa cơ sở dữ liệu SQL.",
    level: "Trung cấp",
    tag: "Kiến thức cơ sở",
  },
  {
    id: 15,
    image: "https://codelearn.io/Upload/Marketing/linux.png",
    title: "Làm quen với Linux cơ bản",
    description:
      "Tìm hiểu các lệnh terminal cơ bản và cấu trúc hệ thống file của Linux.",
    level: "Cơ bản",
    tag: "Kiến thức khác",
  },
];

export default courses;
