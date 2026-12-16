# Đặc Vụ Bóng Đêm
## 🎮 ĐẶC VỤ BÓNG ĐÊM

**Sinh viên thực hiện:** Nguyễn Đức Trường

**Trường:** Đại học Đại Nam

**Đề tài 10:** Game 3D điều khiển bằng cử chỉ tay

[🎮 CHƠI GAME TRỰC TUYẾN](https://truongzedk.github.io/Dac-Vu-Bong-Dem/DacVu-GitHub/)

[📂 XEM MÃ NGUỒN](./DacVu-GitHub/)
**Game nhập vai 3D trên trình duyệt · Đề tài số 10 · Phiên bản 9**

Một tín hiệu từ chiếc máy liên lạc dẫn Zero vào Rừng Linh Mộc. Để tìm em gái Linh Nhi, Zero phải lần theo mật hiệu tiếng chuông, vượt qua năm vùng đất và tìm ra người đứng sau chiếc mặt nạ Dạ Vương.

## Chơi thử

Mở `index.html` bằng Chrome trên máy tính. Chọn nhân vật, đặt tên rồi chọn màn. Có thể chơi ngay bằng bàn phím hoặc bật webcam để điều khiển bằng tay. Nếu trình duyệt từ chối camera khi mở tệp trực tiếp, hãy dùng GitHub Pages hoặc [chạy trên máy](docs/huong-dan.md).

## Điều khiển bằng webcam

Chọn tâm trái, giữa hoặc phải cho tay di chuyển. Giữ ngón trỏ và ngón giữa sát nhau, rồi đưa hai đầu ngón ra khỏi vòng tròn. Càng xa tâm, nhân vật càng đi nhanh. Tay còn lại có thể đánh hoặc tung chiêu.

| Cử chỉ | Hành động | Phím |
|---|---|---|
| Chụm ngón trỏ và giữa | Di chuyển | W A S D |
| Nắm tay | Lướt | Shift |
| Chạm ngón cái và trỏ, duỗi ba ngón còn lại | Đánh thường | Space |
| Chạm ngón cái và giữa, duỗi các ngón còn lại | Mở menu | Esc |

## Bốn chiêu thức

| Phím | Cử chỉ | Chiêu | Tác dụng | MP | Hồi chiêu |
|---|---|---|---|---:|---:|
| 1 | Một ngón | Nguyệt Trảm | Chém mục tiêu gần | 9 | 1 giây |
| 2 | Trỏ và giữa tách hình chữ V | Băng Trận | Đóng băng trong 2 giây | 22 | 4 giây |
| 3 | Ba ngón | Liên Hoa | Hồi tối đa 84 máu | 28 | 7 giây |
| 4 | Bốn ngón | Thiên Phạt | Gọi sét diện rộng | 55 | 10 giây |

## Hành trình tìm Linh Nhi

| Màn | Khu vực | Trùm | Nhiệm vụ |
|---|---|---|---|
| 1–1 | Rừng Linh Mộc | Quỷ Diện | Lấy cuộn băng |
| 1–2 | Núi Băng | Lôi Hầu | Chặn tín hiệu sơ tán giả |
| 1–3 | Hang Thạch Anh | Thiết Ngục | Cứu người giữ chuông |
| 1–4 | Núi Lửa | Xích Y | Giải cứu Linh Nhi |
| 1–5 | Rừng Phong | Dạ Vương | Đoạt mảnh ấn cuối |

## Kho đồ và nâng sao

Nhấn **B** để quản lý tám ô trang bị, nhẫn, ngọc và bình thuốc. Mỗi hai bản trùng giúp một món đồ tăng một sao. Người chơi cũng có thể dùng vàng để cường hóa. Nhân vật tăng sao sau khi hạ tổng cộng 6, 14, 24 và 36 đối thủ.

## Mã nguồn

| Thư mục | Nội dung |
|---|---|
| [game](game/) | Vòng lặp game, chiến đấu, bản đồ và giao diện |
| [ai_cam](ai_cam/) | MediaPipe Hands và xử lý cử chỉ |
| [assets](assets/) | Three.js và tài nguyên nhận diện bàn tay |
| [docs](docs/) | Hướng dẫn chạy và xử lý sự cố |
| [tests](tests/) | Kiểm thử cử chỉ mô phỏng với Node.js |

Dự án dùng HTML, CSS và JavaScript. Three.js dựng cảnh 3D, MediaPipe Hands theo dõi 21 điểm mốc mỗi bàn tay. Các thư viện đi kèm giữ giấy phép của tác giả tương ứng.
