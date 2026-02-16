import { useState, useEffect, useCallback, useRef } from 'react';
import { TodoItem as TodoItemType } from '../types';
import { TodoItem } from './TodoItem';

export function TodoTab() {
  const [todos, setTodos] = useState<TodoItemType[]>([]);
  const [input, setInput] = useState('');
  const saveTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    window.electronAPI.store.get('todos').then((savedTodos: TodoItemType[]) => {
      if (savedTodos && savedTodos.length > 0) setTodos(savedTodos);
    });
  }, []);

  const saveTodos = useCallback((newTodos: TodoItemType[]) => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      window.electronAPI.store.set('todos', newTodos);
    }, 300);
  }, []);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    const newTodos = [...todos, { id: Date.now().toString(), text, completed: false }];
    setTodos(newTodos);
    setInput('');
    saveTodos(newTodos);
  };

  const toggleTodo = (id: string) => {
    const newTodos = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const deleteTodo = (id: string) => {
    const newTodos = todos.filter((t) => t.id !== id);
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing || e.key === 'Process') return;
    if (e.key === 'Enter') {
      e.preventDefault();
      addTodo();
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="flex flex-col h-full">
      {/* 入力エリア */}
      <div className="px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="text-[#007AFF] text-[16px] font-medium flex-shrink-0">＋</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="新しいタスク..."
            className="flex-1 text-[14px] text-[#1A1A1A] dark:text-white bg-transparent outline-none placeholder:text-[#C7C7CC]"
          />
        </div>
      </div>

      {/* タスクリスト */}
      <div className="flex-1 overflow-auto">
        {todos.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-[#C7C7CC] gap-2">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-[13px]">タスクがありません</span>
          </div>
        ) : (
          <div className="p-4">
            <div className="text-[13px] font-semibold text-[#1A1A1A] dark:text-white mb-2">
              今日のタスク
            </div>
            <div className="todo-section-divider mb-3" />
            <div className="space-y-0.5">
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* フッター */}
      {todos.length > 0 && (
        <div className="mx-4 py-3 border-t border-dashed border-black/10 dark:border-white/10 text-[12px] text-[#8E8E93] text-center">
          {todos.length}タスク中 {completedCount}完了
        </div>
      )}
    </div>
  );
}
