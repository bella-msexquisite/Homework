// Dữ liệu trang Messi. Mỗi lần cập nhật chỉ sửa file này.
// Giữ nguyên id của việc cũ để dấu "đã xong" trên máy mọi người không bị mất.
export default {
  kid: 'messi', name: 'Messi', klass: 'Lớp 6/4', tkbName: 'Thời khóa biểu số 5',
  updated: '2026-12-30 22:05',
  holidays: ['2027-01-01'],
  tasks: [
    {id:'t-20261229-camket-bongda', subject:'Bóng đá', due:'2026-12-29', text:'Nộp giấy cam kết thi đấu bóng đá cho cô (nếu chưa nộp)', detail:'Phụ huynh điền và kí theo mẫu Cam kết cô gửi trong nhóm lớp.'},
    {id:'t-20261231-camket-matuy', subject:'Khác', due:'2026-12-31', text:'Nộp giấy Cam kết không tàng trữ, sử dụng ma tuý cho lớp trưởng', detail:'Phụ huynh điền đầy đủ thông tin và kí tên. Hạn chót thứ Năm 31/12.'},
    {id:'t-20270104-ioe-thongtin', subject:'IOE', due:'2027-01-04', text:'IOE: kiểm tra họ tên, trường, lớp trên tài khoản', detail:'Nếu sai thì gửi yêu cầu sửa. Hạn 23h59 ngày 04/01. IOE là tự nguyện.'},
    {id:'t-20270104-ioe-vong20', subject:'IOE', due:'2027-01-04', text:'IOE: làm xong vòng tự luyện 20', detail:'Hạn 23h59 ngày 04/01. Chưa xong thì chưa được đăng kí dự thi.'},
    {id:'t-20270104-ioe-xacthuc', subject:'IOE', due:'2027-01-04', text:'IOE: xác thực tài khoản', detail:'Hạn 23h59 ngày 04/01. Chưa xong thì chưa được đăng kí dự thi.'}
  ],
  exams: [
    {id:'e-20270107-ioe', date:'2027-01-07', end:'2027-01-09', time:'', subject:'IOE vòng xã/phường (thi chính thức)', content:'200 câu, làm tối đa 30 phút', note:'Khối 6 mở đề ca sáng 8h30 (thứ Sáu 08/01, thứ Bảy 09/01) hoặc ca chiều 14h30 (thứ Năm 07/01, thứ Sáu 08/01). Cô sẽ báo ca và địa điểm. Không bấm F5 hoặc Back, không mở trang khác, không đăng nhập nhiều máy.'},
    {id:'e-20270110-bongda', date:'2027-01-10', time:'08:00', subject:'Bóng đá: 6/4 gặp 6/5 (Sân 1)', note:'8h00 đến 9h00, sáng Chủ nhật. Sân bóng đá Lam Sơn, 320/1 Trần Bình Trọng, phường Chợ Quán. Có 2 sân đá cùng lúc nên chú ý đúng giờ.'}
  ],
  notes: [
    {id:'n-20261230-bongda', until:'2027-01-10', text:'Bóng đá Chủ nhật 10/01: Messi trong đội chính thức, sắp xếp đưa đón để con tập và thi đấu đủ. Cô cần phụ huynh hỗ trợ thuê sân tập, ai sẵn lòng thì thả like hoặc nhắn riêng cô hoặc Ban Đại diện lớp.'},
    {id:'n-20261230-ioe', until:'2027-01-09', text:'IOE: các con tự tham gia, tự luyện, đủ điều kiện thì thi tiếp. Tổng đài hỗ trợ IOE 1900.636.876 (08h30 đến 21h00 hằng ngày).'},
    {id:'n-20261223-hocphi', text:'Cô nhắc: một số phụ huynh chưa hoàn tất học phí. Kiểm tra và thanh toán; tra phiếu báo qua link Yoyo cô gửi trong nhóm Zalo lớp hoặc theo mã học sinh trên phiếu báo.'}
  ],
  tkbNote: 'Áp dụng từ 16/11/2026, bán trú',
  tkb: [
    [1, 'HĐTN (2), Văn (2)', 'LSĐL, GDTC (2)'],
    [2, 'KHTN, Tích hợp (3)', 'Công nghệ, Văn (2)'],
    [3, 'Ngoại ngữ, Nhạc, Năng lực số, GDCD', 'GDĐP, Tin QT, Toán'],
    [4, 'Tích hợp (2), Toán (2)', 'Mĩ thuật, LSĐL (2)'],
    [5, 'HĐTN, Tin, KHTN, STEM', 'Tích hợp (3)']
  ],
  papers: [
    {id:'p-toan-1', subject:'Toán', title:'Toán số nguyên, đề 1'},
    {id:'p-toan-2', subject:'Toán', title:'Toán số nguyên, đề 2'},
    {id:'p-toan-3', subject:'Toán', title:'Toán số nguyên, đề 3'},
    {id:'p-khtn', subject:'KHTN', title:'Đề ôn KHTN'},
    {id:'p-gdcd', subject:'GDCD', title:'Đề ôn GDCD'},
    {id:'p-congnghe', subject:'Công nghệ', title:'Đề ôn Công nghệ'},
    {id:'p-tin', subject:'Tin', title:'Đề ôn Tin học'},
    {id:'p-speaking', subject:'Ngoại ngữ', title:'Chủ đề luyện nói tiếng Anh'}
  ]
};
