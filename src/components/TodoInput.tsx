type TodoInputProps = {
  text: string;
  onChange: (value: string) => void;
  onAdd: () => void;
};

export default function TodoInput({ text, onChange, onAdd }: TodoInputProps) {
  return (
    <div className="mt-5 flex items-center gap-3">
      <label htmlFor="todo-input" className="sr-only">
        할 일
      </label>
      <input
        id="todo-input"
        type="text"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 h-11 rounded-xl border border-gray-300 bg-white px-3 text-[15px] placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition"
        placeholder="할 일을 입력하세요"
      />
      <button
        onClick={onAdd}
        className="h-11 rounded-xl bg-blue-600 px-4 text-white text-[15px] font-medium shadow-sm hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-100"
      >
        추가
      </button>
    </div>
  );
}
