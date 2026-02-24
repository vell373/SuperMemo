import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  store: {
    get: (key: string) => ipcRenderer.invoke('store:get', key),
    set: (key: string, value: any) => ipcRenderer.invoke('store:set', key, value),
  },
  window: {
    minimize: () => ipcRenderer.send('window:minimize'),
    close: () => ipcRenderer.send('window:close'),
  },
  setWindowOpacity: (opacity: number) => ipcRenderer.send('window:setOpacity', opacity),
  memo: {
    download: (title: string, content: string) => ipcRenderer.invoke('memo:download', title, content),
  },
});
