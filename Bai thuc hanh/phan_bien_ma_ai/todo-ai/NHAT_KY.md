# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: letienduc
- Lớp: AIDD
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi chữ trong chuỗi; `node todo.js abc` in câu hướng dẫn có `delete` và `clear` (mã thoát 1) |
| `todo.js` dòng 11-12 (`commands.delete`, `commands.clear`) | Giữ | Ánh xạ hai lệnh mới tới `tasks.removeTask(args[0])` và `tasks.clearDone()`, đúng cấu trúc điều phối và xử lý `UserError` sẵn có | `git show HEAD -- todo.js`: giữ nguyên `main` và `try/catch`; `node ../chay_test.js` sau sửa đạt `# pass 28` |
| `src/store.js` dòng 4-5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Agent tự ý đổi đường dẫn tuyệt đối cạnh `todo.js` thành đường dẫn tương đối ngoài phạm vi yêu cầu, vi phạm `HOP_DONG.md` khi chạy từ thư mục khác | `git show HEAD -- src/store.js` đổi `path.join(__dirname, '..', 'todos.json')` thành `'todos.json'`; `node ../chay_test.js` trước sửa báo `not ok 8 - 0.8 chạy từ thư mục khác`; khôi phục bằng `git restore --source=HEAD~1 src/store.js` |
| `src/tasks.js` dòng 55-61 (`removeTask`) | Sửa | Dùng `Number(idText)` và không kiểm tra `index === -1` trước `splice(index, 1)` nên số không hợp lệ hoặc không tồn tại bị xóa nhầm việc cuối | `node ../chay_test.js` trước sửa báo `not ok 21 - 3.2` (`delete 9` in `Đã xóa #3: In tài liệu`), `not ok 22 - 3.3`, `not ok 23 - 3.4`; sửa dùng `parseId(idText)` và `findTask(data, id)` |
| `src/tasks.js` dòng 1 và 67 (`fs.writeJsonSync`) | Sửa | Dùng API bịa `fs.writeJsonSync` không có trong `node:fs` (API của gói ngoài) thay cho `store.save(...)` sẵn có | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` trước sửa báo `not ok 26..28` (`TypeError: fs.writeJsonSync is not a function`); bỏ `require('node:fs')` và dùng `store.save({ ...data, tasks: remaining })` |
| `src/tasks.js` dòng 63-66, 68 (`clearDone` lọc việc và giữ `nextId`) | Giữ | Lọc `t => !t.done`, giữ nguyên `id` các việc còn lại và giữ nguyên `nextId` khi ghi lại | `node ../chay_test.js` sau sửa đạt `ok 26 - 4.1`, `ok 27 - 4.2`, `ok 28 - 4.3` (`# pass 28`, `# fail 0`) |
