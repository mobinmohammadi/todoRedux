import { useSelector } from "react-redux";
import { useCallback, useEffect, useState } from "react";
import { useAppDispatch } from "../redux/App/hooks";
import { addTodo, fetchTodo } from "../redux/Todo.slice";

export default function Todos() {
  const dispatch = useAppDispatch();
  const [titleTodo, setTitleTodo] = useState("");
  const [degreeOfDifficulty, setDegreeOfDifficulty] = useState("");
  const { todos , isLoading } = useSelector((state: any) => state.todoArray);

  const handelAddTodo = () => {
    if (!titleTodo.trim().length || !degreeOfDifficulty.trim().length) return;
    const newTodo :Todo = {
      id: crypto.randomUUID(),
      title: titleTodo,
      difficulty: degreeOfDifficulty,
      completed: false,
    };
    dispatch(addTodo(newTodo));
  };

  useCallback(() => {
    console.log(todos);
  }, [todos]);
  useEffect(() => {
    dispatch(fetchTodo());
  }, []);


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-dana">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 rtl">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          📝 لیست کارها
        </h1>

        {/* Add Todo */}
        <div className="space-y-3 mb-6">
          <input
            type="text"
            value={titleTodo}
            onChange={(e) => setTitleTodo(e.target.value)}
            placeholder="عنوان کار..."
            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Difficulty */}
          <select
            onChange={(e) => setDegreeOfDifficulty(e.target.value)}
            className="w-full px-4 py-2 border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">درجه سختی</option>
            <option value="کم">کم</option>
            <option value="متوسط">متوسط</option>
            <option value="زیاد">زیاد</option>
          </select>

          <button
            onClick={() => handelAddTodo()}
            className="cursor-pointer w-full py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
          >
            افزودن کار
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3">
          {isLoading ?  (
            <div className="">Loading.......</div>
          ) : (

          todos.map((todo: Todo) => (
            <li className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                  {todo.difficulty}
                </span>
                <span className="text-gray-800">{todo.title}</span>
              </div>

              <input type="checkbox" className="w-5 h-5" />
            </li>
          ))
          )}
        </ul>

        {/* Footer */}
        <div className="mt-6 flex justify-between text-sm text-gray-500">
          <span>۳ کار</span>
          <button className="hover:text-red-500">حذف انجام‌شده‌ها</button>
        </div>
      </div>
    </div>
  );
}
