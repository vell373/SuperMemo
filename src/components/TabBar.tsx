type Tab = 'memo' | 'todo';

interface TabBarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function TabBar({ activeTab, onTabChange }: TabBarProps) {
  const tabs: { key: Tab; label: string }[] = [
    { key: 'memo', label: 'メモ' },
    { key: 'todo', label: 'ToDo' },
  ];

  return (
    <div className="no-drag flex gap-6">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`relative text-[15px] font-medium pb-2 transition-colors duration-200 ${
            activeTab === tab.key
              ? 'text-[#1A1A1A] dark:text-white'
              : 'text-[#8E8E93] hover:text-[#636366]'
          }`}
        >
          {tab.label}
          {activeTab === tab.key && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#007AFF] rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
