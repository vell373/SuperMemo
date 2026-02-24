import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { TabBar } from './components/TabBar';
import { MemoTab } from './components/MemoTab';
import { TodoTab } from './components/TodoTab';
import './types';

type Tab = 'memo' | 'todo';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('memo');
  const [opacity, setOpacity] = useState(100);
  const [showOpacity, setShowOpacity] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.all([
      window.electronAPI.store.get('activeTab'),
      window.electronAPI.store.get('windowOpacity'),
    ]).then(([tab, savedOpacity]: [Tab, number]) => {
      if (tab) setActiveTab(tab);
      if (savedOpacity != null) {
        setOpacity(savedOpacity);
      }
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!showOpacity) return;
    const handleClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setShowOpacity(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [showOpacity]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    window.electronAPI.store.set('activeTab', tab);
  };

  const handleOpacityChange = useCallback((value: number) => {
    setOpacity(value);
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      window.electronAPI.store.set('windowOpacity', value);
    }, 300);
  }, []);

  const bgStyle = useMemo(() => {
    const alpha = Math.round((opacity / 100) * 0.95 * 255).toString(16).padStart(2, '0');
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return { backgroundColor: isDark ? `#1C1C1E${alpha}` : `#FAFAFA${alpha}` };
  }, [opacity]);

  if (!loaded) return null;

  return (
    <div className="flex flex-col h-screen backdrop-blur-[20px]" style={bgStyle}>
      {/* ヘッダー（タイトルバー + タブ） */}
      <div className="drag-region flex items-end justify-between px-4 pt-3 pb-0 h-[52px] flex-shrink-0">
        <TabBar activeTab={activeTab} onTabChange={handleTabChange} />
        <div className="relative no-drag" ref={popoverRef}>
          <button
            onClick={() => setShowOpacity(!showOpacity)}
            className="mb-1.5 w-6 h-6 flex items-center justify-center rounded-md text-[#8E8E93] hover:text-[#636366] hover:bg-black/[0.05] transition-all"
            title="透過度設定"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          {showOpacity && (
            <div className="absolute right-0 top-full mt-1 bg-white/95 dark:bg-[#2C2C2E]/95 backdrop-blur-xl rounded-lg shadow-lg border border-black/[0.08] dark:border-white/[0.1] p-3 w-[200px] z-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[#8E8E93]">ウィンドウ透過度</span>
                <span className="text-[11px] font-medium text-[#1A1A1A] dark:text-white">{opacity}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                value={opacity}
                onChange={(e) => handleOpacityChange(Number(e.target.value))}
                className="opacity-slider w-full"
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-[#C7C7CC]">透明</span>
                <span className="text-[10px] text-[#C7C7CC]">不透明</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* コンテンツエリア */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'memo' ? <MemoTab /> : <TodoTab />}
      </div>
    </div>
  );
}
