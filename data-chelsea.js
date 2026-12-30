// Dữ liệu trang Chelsea. Chưa có thời khóa biểu.
// Giữ nguyên id của việc cũ để dấu "đã xong" trên máy mọi người không bị mất.
export default {
  kid: 'chelsea', name: 'Chelsea', klass: 'Lớp 3/6', tkbName: '',
  updated: '2026-12-30 22:05',
  holidays: ['2027-01-01'],
  tasks: [
    {id:'t-20261231-sach-ta', subject:'Tiếng Anh', due:'2026-12-31', text:'Mang theo sách Tiếng Anh'},
    {id:'t-20261231-nhanchia', subject:'Toán', due:'2026-12-31', text:'Ôn bảng nhân, bảng chia'},
    {id:'t-20261231-toan', subject:'Toán', due:'2026-12-31', text:'Xem bài trang 112, 113'},
    {id:'t-20261231-tviet', subject:'Tiếng Việt', due:'2026-12-31', text:'Đọc các bài Tuần 17'},
    {id:'t-20261231-mithuat', subject:'Mĩ thuật', due:'2026-12-31', text:'Hoàn thành bài vẽ, nộp cho cô Mĩ thuật'},
    {id:'t-20261231-kns', subject:'KNS', due:'2026-12-31', text:'Học KNS'},
    {id:'t-20270104-on-ta', subject:'Tiếng Anh', due:'2027-01-04', text:'Ôn Tiếng Anh Toán - Khoa, chủ đề Clothes (kiểm tra trong tháng 1, cô chưa báo ngày)', detail:[
      'Từ vựng: jackets, jumpers, skirts, trousers, glasses, caps, boots, shirts',
      'Mẫu câu: What are they wearing? They\'re wearing blue caps. What is he wearing? He\'s wearing a blue jacket. What is she wearing? She\'s wearing pink glasses.',
      'Mua sắm: Where\'s the clothes shop? May I help you? Let\'s go to the mall! Let\'s buy a grey jacket!',
      'Đề cương và link luyện tập: xem tin của cô trong nhóm Zalo lớp']}
  ],
  exams: [],
  notes: [
    {id:'n-20261230-boi', until:'2027-01-05', due:'2027-01-05', text:'Khảo sát Chương trình Phổ cập bơi HK2 của lớp 3: phụ huynh điền qua link cô gửi trong nhóm Zalo lớp (nhập họ tên học sinh, chọn khối, chọn lớp, chọn nội dung rồi gửi).'},
    {id:'n-20261230-ngoaikhoa', text:'Đăng kí cho bé tham gia ngoại khóa. Phụ huynh tham gia chung thì phí 530.000 đ một người.'},
    {id:'n-20261228-nghitet', until:'2027-01-04', text:'Nghỉ Tết Dương lịch từ thứ Sáu 01/01 đến Chủ nhật 03/01, thứ Hai 04/01 đi học lại.'}
  ],
  tkbNote: '', tkb: [], papers: []
};
