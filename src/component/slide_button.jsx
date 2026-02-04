import { useRef, useState } from "react";

export default function SlideToAction({
  label = "Slide to continue",
  onComplete,
  resetDelay = 800,
}) {
  const trackRef = useRef(null);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const startDrag = (e) => {
    if (isCompleted) return;
    setIsDragging(true);
    e.preventDefault();
  };

  const onDrag = (e) => {
    if (!isDragging || !trackRef.current) return;

    const rect = trackRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;

    let newX = clientX - rect.left - 28;
    const maxX = rect.width - 56;

    newX = Math.max(0, Math.min(newX, maxX));
    setDragX(newX);
  };

  const endDrag = () => {
    if (!trackRef.current) return;

    const maxX = trackRef.current.offsetWidth - 56;
    const success = dragX > maxX * 0.8;

    if (success) {
      setIsCompleted(true);
      onComplete?.();

      setTimeout(() => {
        setDragX(0);
        setIsCompleted(false);
      }, resetDelay);
    } else {
      setDragX(0);
    }

    setIsDragging(false);
  };

  return (
    <div
      ref={trackRef}
      className="relative w-full max-w-sm h-14 rounded-full bg-gray-800 border border-gray-700 overflow-hidden select-none"
      onMouseMove={onDrag}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onTouchMove={onDrag}
      onTouchEnd={endDrag}
    >
      {/* Label */}
      <span
        className={`absolute inset-0 flex items-center justify-center text-sm font-medium text-white transition-opacity duration-300 ${
          dragX > 10 ? "opacity-0" : "opacity-70"
        }`}
      >
        {label}
      </span>

      {/* Progress */}
      <div
        className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300"
        style={{ width: dragX + 56 }}
      />

      {/* SLIDER BUTTON */}
      <button
        type="button"
        aria-label="Slide to confirm"
        className="absolute top-1 left-1 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-grab active:cursor-grabbing focus:outline-none"
        style={{ transform: `translateX(${dragX}px)` }}
        onMouseDown={startDrag}
        onTouchStart={startDrag}
        onClick={(e) => e.preventDefault()} // block click action
      >
        ➜
      </button>
    </div>
  );
}
    