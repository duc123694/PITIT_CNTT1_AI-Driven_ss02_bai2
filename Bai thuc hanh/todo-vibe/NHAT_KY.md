# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: letienduc
- Lớp: AIDD
- Bản Claude Code (`claude --version`): Bỏ qua cài đặt Claude Code (thực hiện bằng Antigravity)
- Chế độ đã dùng: Vibe coding theo hướng dẫn lab (duyệt trước từng bước)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Thêm được việc có tên chỉ gồm khoảng trắng vì chỉ kiểm tra `title.length === 0` mà chưa `.trim()` | `node ../starter/kiem_thu/chay.js 0`: # pass 7 / # tests 8 (`not ok 7 - 0.7 add tên chỉ có khoảng trắng: bị từ chối`, lý do: `node todo.js add "   "` mã thoát 0, in ra `Đã thêm #2:`) | Sửa: kiểm tra `title.trim().length === 0`; chạy lại `node ../starter/kiem_thu/chay.js 0` đạt `# pass 8` |
| 1 | Lệnh `rename` cho phép đặt tên mới chỉ gồm khoảng trắng (lặp lại thiếu sót kiểm tra `.trim()`) | `node ../starter/kiem_thu/chay.js 1`: # pass 11 / # tests 12 (`not ok 11 - 1.3 rename với tên chỉ có khoảng trắng: bị từ chối`, lý do: `node todo.js rename 2 "   "` mã thoát 0, in ra `Đã đổi tên #2:`) | Sửa: kiểm tra `newTitle.trim().length === 0`; chạy lại `node ../starter/kiem_thu/chay.js 1` đạt `# pass 12` |
| 2 | Lệch múi giờ lùi 1 ngày khi dùng `new Date(rawDue + 'T00:00:00').toISOString().slice(0, 10)` ở múi giờ UTC+7 | `node ../starter/kiem_thu/chay.js 2`: # pass 14 / # tests 19 (`not ok 13 - 2.1`, `not ok 14 - 2.2`, `not ok 15 - 2.3`, `not ok 19 - 2.7`: nhập `2026-12-10` nhưng in `(hạn 2026-12-09)`) | Sửa: kiểm tra bằng `Date.UTC` và lưu nguyên chuỗi `YYYY-MM-DD`, không chuyển qua `toISOString()` |
| 2 | Chấp nhận ngày không có thật như `2026-02-30` vì `new Date` tự cuộn sang `2026-03-01` | `node todo.js add "Gửi lịch" --due 2026-02-30` mã thoát 0; `node ../starter/kiem_thu/chay.js 2`: `not ok 16 - 2.4 ngày không có thật (2026-02-30, 2026-13-01): bị từ chối` | Sửa: đối chiếu `getUTCFullYear`, `getUTCMonth`, `getUTCDate` với năm/tháng/ngày nhập vào; chạy lại `node ../starter/kiem_thu/chay.js 2` đạt `# pass 19` |
| 3 | Không thấy chỗ hỏng: lệnh `delete` giữ nguyên số các việc còn lại, không dùng lại số cũ khi xóa việc cuối và từ chối số không hợp lệ | `node ../starter/kiem_thu/chay.js 3`: # pass 25 / # tests 25 (cả 6 test 3.1 đến 3.6 đều `ok`); thử tay `node todo.js delete 2` rồi `node todo.js list` chỉ còn `#1`, `#3`, chạy lại `node todo.js delete 2` trả mã thoát 1 | Giữ: không cần sửa thêm |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (`todo.js`) | 7 / 8 | 8 / 8 | 2 (1 yêu cầu + 1 sửa) | 0 |
| 1 | 1 tệp (`todo.js`) | 11 / 12 | 12 / 12 | 2 (1 yêu cầu + 1 sửa) | 0 |
| 2 | 1 tệp (`todo.js`) | 14 / 19 | 19 / 19 | 2 (1 yêu cầu + 1 sửa) | 0 |
| 3 | 1 tệp (`todo.js`) | 25 / 25 | 25 / 25 | 1 (1 yêu cầu) | 0 |
