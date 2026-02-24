import { app, BrowserWindow, dialog, ipcMain } from 'electron';
import path from 'node:path';
import fs from 'node:fs/promises';
import started from 'electron-squirrel-startup';
import Store from 'electron-store';

if (started) {
  app.quit();
}

const store = new Store<{
  windowBounds: { x: number; y: number; width: number; height: number };
  memo: string;
  todos: Array<{ id: string; text: string; completed: boolean }>;
  activeTab: 'memo' | 'todo';
}>({
  defaults: {
    windowBounds: { x: undefined as any, y: undefined as any, width: 400, height: 500 },
    memo: '',
    todos: [],
    activeTab: 'memo',
  },
});

let mainWindow: BrowserWindow | null = null;

const createWindow = () => {
  const bounds = store.get('windowBounds');

  mainWindow = new BrowserWindow({
    width: bounds.width,
    height: bounds.height,
    x: bounds.x ?? undefined,
    y: bounds.y ?? undefined,
    minWidth: 300,
    minHeight: 400,
    alwaysOnTop: true,
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 12, y: 12 },
    transparent: true,
    backgroundColor: '#00000000',
    roundedCorners: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  // ウィンドウ位置・サイズを保存
  const saveBounds = () => {
    if (mainWindow) {
      store.set('windowBounds', mainWindow.getBounds());
    }
  };
  mainWindow.on('resize', saveBounds);
  mainWindow.on('move', saveBounds);
};

// IPC ハンドラ
ipcMain.handle('store:get', (_event, key: string) => {
  return store.get(key);
});

ipcMain.handle('store:set', (_event, key: string, value: any) => {
  store.set(key, value);
});

ipcMain.on('window:minimize', () => {
  mainWindow?.minimize();
});

ipcMain.on('window:close', () => {
  mainWindow?.close();
});

ipcMain.on('window:setOpacity', (_event, opacity: number) => {
  mainWindow?.setOpacity(opacity);
});

ipcMain.handle('memo:download', async (_event, title: string, content: string) => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    title: '保存先フォルダを選択',
    properties: ['openDirectory'],
  });
  if (result.canceled || result.filePaths.length === 0) return false;

  const fileName = (title || '無題のメモ') + '.md';
  const filePath = path.join(result.filePaths[0], fileName);
  await fs.writeFile(filePath, content, 'utf-8');
  return true;
});

app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
