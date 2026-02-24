import { useState, useEffect, useRef, useCallback } from 'react';
import Markdown from 'react-markdown';
import remarkBreaks from 'remark-breaks';
import { Toolbar } from './Toolbar';

export function MemoTab() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    Promise.all([
      window.electronAPI.store.get('memoTitle'),
      window.electronAPI.store.get('memo'),
    ]).then(([savedTitle, savedMemo]: [string, string]) => {
      if (savedTitle) setTitle(savedTitle);
      if (savedMemo) setContent(savedMemo);
    });
  }, []);

  const saveData = useCallback((newTitle: string, newContent: string) => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      window.electronAPI.store.set('memoTitle', newTitle);
      window.electronAPI.store.set('memo', newContent);
    }, 1000);
  }, []);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTitle(value);
    saveData(value, content);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);
    saveData(title, value);
  };

  const handleDownload = () => {
    window.electronAPI.memo.download(title, content);
  };

  const handleCopy = () => {
    const text = title ? `${title}\n\n${content}` : content;
    navigator.clipboard.writeText(text).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const handleInsert = (before: string, after: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = content.substring(start, end);
    const newContent =
      content.substring(0, start) + before + selected + after + content.substring(end);

    setContent(newContent);
    saveData(title, newContent);

    requestAnimationFrame(() => {
      textarea.focus();
      if (selected.length > 0) {
        textarea.setSelectionRange(start + before.length, end + before.length);
      } else {
        const cursorPos = start + before.length;
        textarea.setSelectionRange(cursorPos, cursorPos);
      }
    });
  };

  return (
    <div className="flex flex-col h-full">
      <Toolbar
        onInsert={handleInsert}
        isPreview={isPreview}
        onTogglePreview={() => setIsPreview(!isPreview)}
        onCopy={handleCopy}
        onDownload={handleDownload}
        isCopied={isCopied}
      />
      <div className="flex-1 overflow-auto">
        {isPreview ? (
          <div className="p-4">
            {title && (
              <>
                <h1 className="text-[18px] font-semibold text-[#1A1A1A] dark:text-white mb-2 font-['-apple-system','BlinkMacSystemFont','SF_Pro_Display']">
                  {title}
                </h1>
                <div className="memo-divider mb-4" />
              </>
            )}
            <div className="markdown-preview text-[14px] text-[#3A3A3C] dark:text-[#EBEBF5] select-text leading-relaxed">
              <Markdown remarkPlugins={[remarkBreaks]}>{content || '*ここにプレビューが表示されます...*'}</Markdown>
            </div>
          </div>
        ) : (
          <div className="p-4 flex flex-col h-full">
            <input
              type="text"
              value={title}
              onChange={handleTitleChange}
              placeholder="無題のメモ"
              className="text-[18px] font-semibold text-[#1A1A1A] dark:text-white bg-transparent outline-none w-full mb-2 placeholder:text-[#C7C7CC] font-['-apple-system','BlinkMacSystemFont','SF_Pro_Display']"
            />
            <div className="memo-divider mb-4" />
            <textarea
              ref={textareaRef}
              value={content}
              onChange={handleChange}
              placeholder="思考を整理する場所..."
              className="flex-1 w-full text-[14px] text-[#3A3A3C] dark:text-[#EBEBF5] bg-transparent resize-none outline-none select-text leading-[1.6] placeholder:text-[#C7C7CC] placeholder:italic"
              spellCheck={false}
            />
          </div>
        )}
      </div>
    </div>
  );
}
