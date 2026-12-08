const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function isValidDate(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const [, , cmd, ...args] = process.argv;

if (cmd === 'add') {
  let due = null;
  const posArgs = [];
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--due') {
      const rawDue = args[i + 1];
      if (!rawDue || !/^\d{4}-\d{2}-\d{2}$/.test(rawDue)) {
        fail('Lỗi: Ngày hạn phải có dạng YYYY-MM-DD.');
      }
      if (!isValidDate(rawDue)) {
        fail('Lỗi: Ngày hạn không hợp lệ.');
      }
      due = rawDue;
      i += 1;
    } else {
      posArgs.push(args[i]);
    }
  }
  const title = posArgs[0];
  if (!title || title.trim().length === 0) {
    fail('Lỗi: Tên việc không được rỗng.');
  }
  const data = loadData();
  const id = data.nextId;
  data.nextId += 1;
  const item = { id, title, done: false };
  if (due) item.due = due;
  data.items.push(item);
  saveData(data);
  console.log(`Đã thêm #${id}: ${title}`);
} else if (cmd === 'list') {
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    const sorted = [...data.items].sort((a, b) => a.id - b.id);
    for (const item of sorted) {
      const mark = item.done ? '[x]' : '[ ]';
      const dueStr = item.due ? ` (hạn ${item.due})` : '';
      console.log(`#${item.id} ${mark} ${item.title}${dueStr}`);
    }
  }
} else if (cmd === 'done') {
  const id = Number(args[0]);
  if (!Number.isInteger(id) || id <= 0) {
    fail('Lỗi: Số việc không hợp lệ.');
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
} else if (cmd === 'rename') {
  const id = Number(args[0]);
  const newTitle = args[1];
  if (!Number.isInteger(id) || id <= 0) {
    fail('Lỗi: Số việc không hợp lệ.');
  }
  if (!newTitle || newTitle.trim().length === 0) {
    fail('Lỗi: Tên mới không được rỗng.');
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  item.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
} else if (cmd === 'delete') {
  const id = Number(args[0]);
  if (!Number.isInteger(id) || id <= 0) {
    fail('Lỗi: Số việc không hợp lệ.');
  }
  const data = loadData();
  const idx = data.items.findIndex((t) => t.id === id);
  if (idx === -1) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.items.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
} else {
  fail('Lỗi: Lệnh không hợp lệ. Dùng: add, list, done, rename, delete.');
}
