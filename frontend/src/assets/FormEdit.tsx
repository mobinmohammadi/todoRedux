import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";

import Modal from "react-bootstrap/Modal";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../redux/App/hooks";
import { editTodo } from "../redux/Todo.slice";

interface IFormEdit {
  show: boolean;
  handleClose: () => void;
  todo: Todo | null;
}

function FormEdit({ show, handleClose, todo }: IFormEdit) {
  const dispatch = useAppDispatch();
  const [newTitle, setNewTitle] = useState<string>("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (todo) {
      setNewTitle(todo.title)
      setCompleted(todo.completed)
    }
  } , [todo])


  const editeData = () => {
    if(!todo || !newTitle?.trim()) return

    dispatch(editTodo({
      ...todo,
      title : newTitle,
      completed
    }))
    handleClose()
  };

  



  if(!todo) return null



  console.log("selectedTodo ==> ", todo);
  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>ویرایش تودو</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="flex flex-col gap-5 text-gray-900">
            <div className="flex flex-col gap-2">
              <label htmlFor="ویرایش نام"></label>
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                type="text"
                placeholder="...."
                className="bg-slate-800 text-white pr-2 rounded-sm text-xl p-2"
              />
            </div>
            <div className="w-full ">
              <label htmlFor="وضعیت"></label>
              <select
                name=""
                value={completed ? "1" : "0"}
                onChange={(e) => setCompleted(e.target.value === "1")}
                className="w-full bg-slate-900 text-white p-2"
                id=""
              >
                <option value="1"> انجام شده ✅</option>
                <option value="0">انجام نشده💔</option>
              </select>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={editeData}
          >
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default FormEdit;
