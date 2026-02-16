import { TodoItem as TodoItemType } from '../types';

interface TodoItemProps {
  todo: TodoItemType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className={`flex items-center gap-2 py-2 px-1 rounded-md group transition-all ${
      todo.completed ? '' : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.04]'
    }`}>
      {/* チェックボックス */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-[18px] h-[18px] flex-shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${
          todo.completed
            ? 'bg-[#34C759] border-[#34C759] text-white'
            : 'border-[#C7C7CC] hover:border-[#34C759]'
        }`}
      >
        {todo.completed && (
          <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* タスクテキスト */}
      <span
        className={`flex-1 text-[14px] select-text leading-[1.4] transition-all ${
          todo.completed
            ? 'text-[#8E8E93] line-through'
            : 'text-[#1A1A1A] dark:text-white'
        }`}
      >
        {todo.text}
      </span>

      {/* ドラッグハンドル */}
      <span className="opacity-0 group-hover:opacity-100 text-[#C7C7CC] text-[16px] cursor-grab transition-opacity select-none">
        ︙
      </span>

      {/* 削除ボタン */}
      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 text-[#C7C7CC] hover:text-[#FF3B30] hover:scale-110 text-[16px] transition-all"
        title="削除"
      >
        🗑
      </button>
    </div>
  );
}
