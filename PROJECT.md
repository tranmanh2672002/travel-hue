# Travel Hue · Nét đẹp Cố đô Huế

Khách quét mã QR bằng camera điện thoại để mở tour Hà Nội – Huế 3 ngày 2 đêm. Mỗi lần vuốt dọc đưa khách đến một cảnh mới. Người cần tra cứu nhanh có thể chọn thẳng một ngày trong mục lục.

## Kịch bản đề xuất

| Cảnh | Nội dung chính | Chuyển động |
| --- | --- | --- |
| 01 · Nét đẹp Cố đô Huế | Ngọ Môn, tên tour, thời lượng, gợi ý vuốt lên | Mây trôi trên nền giấy, mái điện và núi tách lớp khi cuộn |
| 02 · Tổng quan | Hà Nội – Huế – Hà Nội, 16–18/03/2027, nhóm 10 sinh viên, máy bay và xe 16 chỗ | Nét vẽ nối ba ngày |
| 03 · Ngày 1 – Đến Huế | Đón ở Phú Bài, nhận phòng, Quốc Học, Đại Nội | Mái điện hiện qua cổng |
| 04 · Ngày 1 – Huế lên đèn | Cầu Tràng Tiền, bến Tòa Khâm, Ca Huế trên thuyền rồng, phố Phạm Ngũ Lão | Ánh đèn phản chiếu trên sông |
| 05 · Ngày 2 – Thủy Xuân | Lăng Tự Đức và trải nghiệm tự tay se hương | Bó hương mở hình quạt |
| 06 · Ngày 2 – Từ lăng về phố | Lăng Khải Định, bữa tối và giao lưu “Một khoảnh khắc ở Huế” | Họa tiết khảm hiện dần |
| 07 · Ngày 3 – Tạm biệt Huế | Chùa Thiên Mụ, tháp Phước Duyên, chợ Đông Ba, Cồn Hến, bay về Hà Nội | Tháp hiện qua lớp sương |
| 08 · Vị Huế | Bún bò, cơm niêu, cơm hến, địa điểm ăn theo ngày | Ảnh món ăn xuất hiện lần lượt |
| 09 · Dịch vụ đồng hành | Chỉ nêu tên và vai trò của nhà cung cấp chính cho lưu trú, đưa đón, hướng dẫn và bảo hiểm | Ảnh lưu trú trượt nhẹ |
| 10 · Trước khi đặt tour | Tóm tắt cách đặt chỗ, thanh toán, hủy, hoàn tiền và trường hợp bất khả kháng | Mở từng mục theo yêu cầu |
| 11 · Giá bán tour | **4.688.205 VNĐ/người** | Giữ giá đứng yên trên nền ảnh Huế |

Mỗi ngày có nút **Xem giờ chi tiết** mở bảng lịch trình cuộn riêng. Đóng bảng sẽ trở về đúng cảnh. Dùng tiếng Việt, nền giấy ngà, chữ nâu, xanh ngọc và điểm nhấn vàng đất. Chữ viết tay dành cho tiêu đề ngắn.

## Nội dung và phạm vi

Nguồn là [bản Canva của nhóm](https://www.canva.com/design/DAHdt18Qwhs/I7PyuiJqm2HWk545QFlM0w/edit), trang 5–13 cho hành trình, 14–29 cho dịch vụ, 30–32 cho chính sách và 36 cho giá. Rà lại giờ, dịch vụ và quyền sử dụng ảnh trước khi phát hành. Không đưa phân tích khách hàng nội bộ lên trang khách xem. Dùng giá bán mỗi người bằng tổng giá bán ở trang 36 chia cho 10 và chỉ hiển thị một lần ở cảnh cuối. Bỏ nhà cung cấp dự phòng, hồ sơ chi tiết của nhà cung cấp, bảng tính và các khoản chi phí khỏi toàn bộ website, kể cả phần mở rộng.

Lịch ngày 2 ở trang 8–9 chưa ghi hoạt động từ 16:00 đến 17:30. Giữ nguyên khoảng trống đến khi có xác nhận.

## Công nghệ và vận hành

- Next.js App Router, TypeScript, CSS Modules. Tách dữ liệu tour khỏi phần trình bày để đổi lịch mà không sửa hiệu ứng.
- Dùng cuộn tự nhiên và CSS Scroll Snap. Chỉ chạy JavaScript phía khách cho mục lục, bảng chi tiết và các hiệu ứng cần tương tác.
- Chạy tại máy bằng `npm ci` rồi `npm run dev`. Kiểm tra bằng `npm run lint` và `npm run build`.
- QR thử nghiệm trỏ đến máy chạy web cùng Wi-Fi. QR in ấn phải trỏ tới URL HTTPS ổn định, mở không cần đăng nhập. Giữ URL khi cập nhật tour để dùng lại bản in.

Xem [kế hoạch](tasks/plan.md) và [tiến độ](tasks/todo.md).
