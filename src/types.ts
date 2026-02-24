export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface ElectronAPI {
  store: {
    get: (key: string) => Promise<any>;
    set: (key: string, value: any) => Promise<void>;
  };
  window: {
    minimize: () => void;
    close: () => void;
  };
  setWindowOpacity: (opacity: number) => void;
  memo: {
    download: (title: string, content: string) => Promise<boolean>;
  };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
