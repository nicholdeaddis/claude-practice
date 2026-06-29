"use client";

import { useRef, useState } from "react";

type Task = {
  id: number;
  text: string;
  done: boolean;
};

function arrayMove<T>(arr: T[], from: number, to: number): T[] {
  const updated = [...arr];
  const [moved] = updated.splice(from, 1);
  updated.splice(to, 0, moved);
  return updated;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  const itemRefs = useRef<Record<number, HTMLLIElement | null>>({});
  const dragInfo = useRef<{ startY: number; height: number; index: number } | null>(
    null
  );

  function addTask() {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks([...tasks, { id: Date.now(), text: trimmed, done: false }]);
    setText("");
  }

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function handleDragHandleMouseDown(taskId: number, e: React.MouseEvent) {
    e.preventDefault();
    const index = tasks.findIndex((t) => t.id === taskId);
    const el = itemRefs.current[taskId];
    if (!el || index === -1) return;

    const height = el.getBoundingClientRect().height + 8; // row height + gap
    dragInfo.current = { startY: e.clientY, height, index };
    setDraggingId(taskId);
    setOffsetY(0);

    function onMouseMove(moveEvent: MouseEvent) {
      if (!dragInfo.current) return;
      const delta = moveEvent.clientY - dragInfo.current.startY;
      setOffsetY(delta);

      const stepsMoved = Math.round(delta / dragInfo.current.height);
      if (stepsMoved !== 0) {
        const newIndex = Math.min(
          Math.max(dragInfo.current.index + stepsMoved, 0),
          tasks.length - 1
        );
        if (newIndex !== dragInfo.current.index) {
          const fromIndex = dragInfo.current.index;
          setTasks((current) => arrayMove(current, fromIndex, newIndex));
          dragInfo.current.index = newIndex;
          dragInfo.current.startY = moveEvent.clientY;
          setOffsetY(0);
        }
      }
    }

    function onMouseUp() {
      dragInfo.current = null;
      setDraggingId(null);
      setOffsetY(0);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }

  return (
    <div className="flex min-h-screen flex-col items-center pt-24 text-center">
      <h1 className="text-3xl font-semibold">I&apos;m the captain of my soul</h1>
      <p className="mt-2 text-sm text-gray-500">My first deployed app.</p>

      <div className="mt-10 w-full max-w-sm">
        <div className="flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
            placeholder="Add a task"
            className="flex-1 rounded border border-gray-300 px-3 py-2 text-sm"
          />
          <button
            onClick={addTask}
            className="rounded bg-black px-4 py-2 text-sm font-medium text-white"
          >
            Add
          </button>
        </div>

        <ul className="mt-6 space-y-2 text-left">
          {tasks.map((task) => {
            const isDragging = draggingId === task.id;
            return (
              <li
                key={task.id}
                ref={(el) => {
                  itemRefs.current[task.id] = el;
                }}
                style={
                  isDragging
                    ? {
                        transform: `translateY(${offsetY}px)`,
                        position: "relative",
                        zIndex: 10,
                      }
                    : undefined
                }
                className={`flex w-full items-center justify-between rounded border bg-white px-3 py-2 ${
                  isDragging
                    ? "border-gray-400 shadow-lg"
                    : "border-gray-200"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    onMouseDown={(e) => handleDragHandleMouseDown(task.id, e)}
                    className="cursor-grab text-gray-400 active:cursor-grabbing"
                  >
                    ⋮⋮
                  </span>
                  <span
                    className={
                      task.done ? "text-gray-400 line-through" : "text-gray-900"
                    }
                  >
                    {task.text}
                  </span>
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="text-xs text-blue-600"
                  >
                    {task.done ? "Undo" : "Done"}
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-xs text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
