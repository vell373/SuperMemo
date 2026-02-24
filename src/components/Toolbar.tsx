interface ToolbarProps {
  onInsert: (before: string, after: string) => void;
  isPreview: boolean;
  onTogglePreview: () => void;
  onCopy: () => void;
  onDownload: () => void;
  isCopied?: boolean;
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

function CopyIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
  );
}

const btnClass = "w-7 h-7 flex items-center justify-center rounded-md text-[#3A3A3C] dark:text-[#EBEBF5] hover:bg-black/[0.05] dark:hover:bg-white/10 transition-all";

export function Toolbar({ onInsert, isPreview, onTogglePreview, onCopy, onDownload, isCopied }: ToolbarProps) {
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

      <button
        onClick={onCopy}
        className={`${btnClass} ${isCopied ? 'text-[#34C759]' : ''}`}
        title="コピー"
      >
        {isCopied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <button onClick={onDownload} className={btnClass} title="ダウンロード">
        <DownloadIcon />
      </button>
    </div>
  );
}
