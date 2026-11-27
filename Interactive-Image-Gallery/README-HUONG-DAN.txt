INTERACTIVE IMAGE GALLERY — HƯỚNG DẪN

1. Giải nén ZIP, mở thư mục bằng VS Code và chạy index.html bằng Live Server.
2. Trang có sáu ảnh thumbnail, mỗi ảnh đều có alt mô tả. Ảnh dùng URL Unsplash nên cần Internet.
3. JavaScript giữ mouseover và mouseleave, đồng thời bổ sung focus và blur.
4. window.addEventListener("load", setupGallery) gọi hàm khi trang tải xong.
5. addTabFocus() có console.log, vòng lặp for và setAttribute("tabindex","0").
6. Kiểm tra chuột: rê lên từng ảnh, xem ảnh lớn/chú thích đổi; rê ra ngoài để khôi phục ảnh mặc định.
7. Kiểm tra bàn phím: nhấn Tab qua sáu ảnh, kiểm tra viền focus, ảnh lớn và chú thích; chuyển Tab ra ngoài để khôi phục.
8. Mở Developer Tools > Console để xem thông báo xác nhận sự kiện.

XÁC THỰC TRƯỚC KHI NỘP
- W3C: https://validator.w3.org/
- WAVE: https://wave.webaim.org/
- axe DevTools: https://www.deque.com/axe/devtools/

Lưu ý: Bạn cần tự chạy các công cụ trên URL trang đã xuất bản hoặc file trang phù hợp. Không thể khẳng định kết quả xác thực khi chưa chạy thực tế. Sửa các lỗi được báo và lưu ảnh chụp kết quả.

LƯU TRỮ VÀ ĐÁNH GIÁ NGANG HÀNG
- Xuất bản thư mục bằng GitHub Pages, Netlify hoặc dịch vụ giảng viên yêu cầu; sau đó gửi URL công khai.
- Đánh giá bài của bạn học theo các tiêu chí: đủ sáu ảnh và alt; mouseover/mouseleave hoạt động; Tab/focus/blur hoạt động; trang mở được; không có lỗi accessibility nghiêm trọng.
- Viết ít nhất một điểm tốt và một góp ý cụ thể, lịch sự.
- Mục 11 và 12 cần thao tác trên nền tảng lớp học/tài khoản của bạn, không thể tự thực hiện chỉ bằng mã nguồn.
