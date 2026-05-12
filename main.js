const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const db = require('./backend/database'); 

function createWindow() {
  const win = new BrowserWindow({
    width: 1300,
    height: 900,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    title: "نظام إنجاز ERP - النسخة الاحترافية",
    autoHideMenuBar: true,
  });

  win.loadURL('http://localhost:5173');
}

// --- قسم استقبال الأوامر (IPC) ---
ipcMain.on('search-item', (event, searchTerm) => {
  const query = "SELECT * FROM items WHERE name LIKE ? OR code LIKE ?";
  db.all(query, [`%${searchTerm}%`, `%${searchTerm}%`], (err, rows) => {
    if (err) {
      event.reply('item-results', []);
    } else {
      event.reply('item-results', rows);
    }
  });
});

// السطور اللي كانت ناقصة ومهمة جداً لفتح البرنامج:
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});