import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../redux/App/hooks";
import { addTodo, fetchTodo } from "../redux/Todo.slice";
import FormEdit from "./FormEdit";
import DeleteModal from "./DeleteModal";
import CustomLoader from "../util/CustomLoader";

export default function Todos() {
  const dispatch = useAppDispatch();
  const [titleTodo, setTitleTodo] = useState("");
  const [degreeOfDifficulty, setDegreeOfDifficulty] = useState("");

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const handleShow = () => setShow(true);

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = () => setShowDelete(true);

  const {
    todos,
    isLoadingAdd,
    isLoadingFetch,
    isLoadingDelete,
    isLoadingEdite,
  } = useSelector((state: any) => state.todoArray);

  const handelAddTodo = () => {
    if (!titleTodo.trim().length || !degreeOfDifficulty.trim().length) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: titleTodo,
      difficulty: degreeOfDifficulty,
      completed: false,
    };
    dispatch(addTodo(newTodo));
  };

  useEffect(() => {
    dispatch(fetchTodo());
  }, []);

  const handleEdit = (todo: Todo) => {
    // dispatch(editTodo(todo));
    setSelectedTodo(todo);
    handleShow();
  };
  const handleDelete = (todo: Todo) => {
    setSelectedTodo(todo);
    handleShowDelete();
  };

  return (
    <>
      {isLoadingFetch ? (
        <CustomLoader title="در حال لود دیتا ها..." />
      ) : (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-dana">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 rtl">
            {/* Header */}
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              📝 لیست کارها
            </h1>

            {/* Add Todo */}
            <div className="space-y-3 mb-6 flex flex-col gap-3">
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
                {isLoadingAdd ? (
                  <span className="">در حال ثبت...</span>
                ) : (
                  <span> افزودن کار</span>
                )}
              </button>
            </div>

            {/* Todo List */}
            <ul className="space-y-3 ss pl-0">
              {isLoadingAdd ? (
                <CustomLoader title="در حال ساخت تودو...." />
              ) : isLoadingEdite ? (
                <CustomLoader title="در حال بروزرسانی ...." />
              ) : isLoadingDelete ? (
                <CustomLoader title="در حال حذف تودو..." />
              ) : (
                todos.map((todo: Todo) => (
                  <li
                    key={todo.id}
                    className={`flex ${
                      todo.completed
                        ? " border-r-green-400"
                        : "border-r-red-500"
                    } border-r-2 items-center justify-between bg-gray-50 px-4 py-3 rounded-xl`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`${
                          todo.completed == true ? "bg-green-500" : "bg-red-500"
                        } p-1 rounded-sm text-white pr-2 pl-2 `}
                      >
                        {todo.completed == true ? "انجام شده" : "انجام نشده"}
                      </span>
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 ">
                        {todo.difficulty}
                      </span>
                      <span className="text-gray-800">{todo.title}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* دکمه ویرایش */}
                      <button
                        onClick={() => handleEdit(todo)}
                        className="text-blue-600 font-bold cursor-pointer hover:text-blue-800 text-sm"
                      >
                        ویرایش
                      </button>

                      {/* دکمه حذف */}
                      <button
                        onClick={() => handleDelete(todo)}
                        className="text-red-600 font-bold cursor-pointer hover:text-red-800 text-sm"
                      >
                        حذف
                      </button>
                    </div>
                  </li>
                ))
              )}
            </ul>

            {/* Footer */}
            <div className="mt-6 flex justify-between text-sm text-gray-500">
              <span>{todos.length} کار</span>
              <button className="hover:text-red-500">حذف انجام‌شده‌ها</button>
            </div>
          </div>
          <FormEdit show={show} handleClose={handleClose} todo={selectedTodo} />
          <DeleteModal
            showDelete={showDelete}
            handleCloseDelete={handleCloseDelete}
            todo={selectedTodo}
          />
        </div>
      )}
    </>
  );
}
