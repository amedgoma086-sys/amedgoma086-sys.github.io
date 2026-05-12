const sqlite3 = require('sqlite3').verbose(); // السطر ده كان هو المشكلة
const path = require('path');

// تحديد مكان ملف قاعدة البيانات في الفولدر الرئيسي
const dbPath = path.join(__dirname, '../engaz.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("خطأ في الاتصال بقاعدة البيانات:", err.message);
  } else {
    console.log("تم الاتصال بقاعدة البيانات بنجاح.");
  }
});

// إنشاء الجداول الأساسية
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT,
    name TEXT,
    category TEXT,
    price REAL,
    qty INTEGER
  )`);
});

module.exports = db;