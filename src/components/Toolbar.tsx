interface ToolbarProps {
  onInsert: (before: string, after: string) => void;
  isPreview: boolean;
  onTogglePreview: () => void;
}

function LinkIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.078a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.34 8.878" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
    </svg>
  );
}

const btnClass = "w-7 h-7 flex items-center justify-center rounded-md text-[#3A3A3C] dark:text-[#EBEBF5] hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all";

export function Toolbar({ onInsert, isPreview, onTogglePreview }: ToolbarProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 border-b border-black/[0.06] dark:border-white/[0.08]">
      <button onClick={() => onInsert('**', '**')} title="太字"
        className={`${btnClass} text-[14px] font-semibold`}>
        B
      </button>
      <button onClick={() => onInsert('*', '*')} title="斜体"
        className={`${btnClass} text-[14px] italic`}>
        I
      </button>
      <button onClick={() => onInsert('<u>', '</u>')} title="下線"
        className={`${btnClass} text-[14px] underline`}>
        U
      </button>
      <button onClick={() => onInsert('`', '`')} title="コード"
        className={btnClass}>
        <CodeIcon />
      </button>
      <button onClick={() => onInsert('[', '](url)')} title="リンク"
        className={btnClass}>
        <LinkIcon />
      </button>

      <div className="flex-1" />

      <button
        onClick={onTogglePreview}
        title={isPreview ? '編集モード' : 'プレビュー'}
        className={`px-3 py-1 text-[11px] font-medium rounded-full transition-all ${
          isPreview
            ? 'bg-[#007AFF]/10 text-[#007AFF]'
            : 'text-[#8E8E93] hover:text-[#636366] hover:bg-black/[0.04]'
        }`}
      >
        {isPreview ? '編集' : 'プレビュー'}
      </button>

      <button className={`${btnClass} text-[18px]`} title="その他">
        <MoreIcon />
      </button>
    </div>
  );
}
