# Kế hoạch triển khai Travel Hue

Đề xuất chờ duyệt. Thực hiện theo thứ tự dưới đây. Mỗi bước chỉ chuyển tiếp sau khi kiểm tra đầu ra.

1. **Khởi tạo và mô tả.** Kiểm tra phiên bản đã cài, chạy lint và rà [kịch bản](../PROJECT.md) với chủ dự án.
2. **Mẫu tương tác hai cảnh.** Làm trang bìa và tổng quan trước. Dùng 100svh làm chiều cao tối thiểu, scroll-snap-align và scroll-snap-stop. Thử vuốt chậm, nhanh, vuốt ngược, lăn chuột và phím mũi tên. Chỉ tiếp tục khi chữ không bị cắt và không bị kẹt khi tăng cỡ chữ.
3. **Hoàn thiện tour.** Đưa dữ liệu theo ngày vào src/data, thêm 9 cảnh còn lại, mục lục, tiến độ và bảng giờ. So từng mốc với Canva. Cảnh 9 chỉ nêu tên và vai trò nhà cung cấp chính. Cảnh 10 tóm tắt chính sách. Cảnh 11 chỉ ghi giá bán mỗi người theo trang 36 chia cho 10. Bỏ toàn bộ chi tiết chi phí và nhà cung cấp dự phòng. Mở và đóng bảng bằng cảm ứng và bàn phím, kiểm tra vị trí và tiêu điểm được phục hồi.
4. **Hình ảnh và chuyển động.** Tách nền, ảnh và chữ. Dùng transform và opacity theo tiến độ cuộn, tải trước ảnh bìa, tải chậm ảnh phía dưới. Khi bật giảm chuyển động hoặc trình duyệt thiếu hỗ trợ, hiện đủ nội dung tĩnh. Kiểm tra trên màn hình 360×800, 390×844 và 1440×900.
5. **Kiểm thử và QR.** Chạy lint và build, kiểm tra liên kết trực tiếp từng cảnh và QR nội bộ. Sau khi có địa chỉ phát hành được duyệt, xuất QR SVG và PNG. Quét bản in thử trên iOS Safari và Android Chrome qua mạng di động trước khi in hàng loạt.

## Rủi ro cần kiểm soát

- Thanh địa chỉ di động thay đổi chiều cao màn hình. Dành khoảng an toàn cho nút điều hướng và kiểm tra cả khi xoay ngang.
- Ảnh lớn làm chậm lần mở đầu qua mạng di động. Ưu tiên ảnh bìa nén, tránh video tự phát.
- QR mạng nội bộ hết hiệu lực khi đổi IP hoặc tắt máy. Tách rõ tệp thử và tệp phát hành.
