# Travel Hue

Xem [kịch bản](PROJECT.md), [kế hoạch](tasks/plan.md) và [tiến độ](tasks/todo.md).

Cài bằng `npm ci`, chạy thử bằng `npm run dev`. Kiểm tra bằng `npm run lint` và `npm run build`. Chạy bản dựng bằng `npm run start -- -p 3412`.

Chỉnh nội dung trong src/app/tour.ts. Nguồn ảnh ở src/app/credits.json và mục Nguồn ảnh trên website.

Chạy `node qr.mjs http://192.168.1.134:3412` để tạo lại tour-qr.png và tour-qr.svg. Đổi địa chỉ theo IP Wi-Fi của máy chủ hoặc URL HTTPS chính thức trước khi in. QR nội bộ chỉ hoạt động khi máy chủ đang chạy và hai thiết bị kết nối được với nhau.
