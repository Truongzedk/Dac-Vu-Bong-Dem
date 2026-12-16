# Chạy trên MacBook

Mở thư mục chứa index.html trong VS Code, chọn Terminal → New Terminal. Nếu đã cài Python 3, chạy lệnh sau.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Mở [trang game](http://127.0.0.1:8000) bằng Chrome. Nhấn Ctrl + C trong Terminal để dừng máy chủ.

- Chọn **Bật webcam** và cho phép truy cập camera. Nếu không thấy tay, kiểm tra quyền camera của trình duyệt và ánh sáng.
- Nếu game giật, bật **Nhẹ**. Đặt tâm về phía tay điều khiển và giữ cả bàn tay trong khung.
- Nhấn **Q** để hồi máu, **E** để hồi năng lượng, **M** để chọn màn và **F** để qua cổng đã mở.
- Khi có Node.js, chạy `node tests/gestures.cjs` từ thư mục gốc để kiểm tra cử chỉ mô phỏng.
