// KeyboardInputBar.tsx
import { useState, useRef } from "react";

export default function KeyboardInputBar({
  value,
  onChange,
  onSend,
  placeholder
}: {
  value: string;
  onChange: (val: string) => void;
  onSend: () => void;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [hovered, setHovered] = useState(false);

  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const handleSend = () => {
    if (!value.trim()) return;
    onSend();
    inputRef.current?.blur(); // 移动端收起键盘
  };

  return (
    <div
      className="fixed bottom-0 left-0 w-full z-50 px-4 bg-[#0E0E12]"
      style={{
        paddingBottom: isMobile ? 'env(safe-area-inset-bottom)' : 0,
      }}
    >
      <div className="relative flex items-center h-[70px]">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className="flex-1 bg-[#17181C] border border-white/20 rounded-full 
            py-3 px-4 text-white/80 focus:outline-none focus:border-[#27E6FF]"
          placeholder={placeholder}
        />
        <button
          onClick={handleSend}
          className="absolute right-4 p-2"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img
            src={hovered ? "/robot/send.svg" : "/robot/send1.svg"}
            alt="Send"
            className="h-6 w-6"
          />
        </button>
      </div>
    </div>
  );
}
