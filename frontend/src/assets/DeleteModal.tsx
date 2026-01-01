import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";

import Modal from "react-bootstrap/Modal";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../redux/App/hooks";
import { deleteTodo } from "../redux/Todo.slice";

interface IFormEdit {
  showDelete: boolean;
  handleCloseDelete: () => void;
  
  todo: Todo | null;
}

function DeleteModal({ showDelete, handleCloseDelete, todo }: IFormEdit) {
  const dispatch = useAppDispatch();
  const [newTitle, setNewTitle] = useState<string>("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (todo) {
      setNewTitle(todo.title);
      setCompleted(todo.completed);
    }
  }, [todo]);

  const deleteTodoHandler = () => {
    if (!todo || !newTitle?.trim()) return;

    dispatch(deleteTodo(todo.id));
    handleCloseDelete();
  };

  if (!todo) return null;

  console.log("selectedTodo ==> ", todo);
  return (
    <>
      <Modal show={showDelete} onHide={handleCloseDelete}>
        <Modal.Header closeButton>
          <Modal.Title>ویرایش تودو</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <span> آیا از حذف تودو " {todo.title} " مطمعن هستید؟</span>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseDelete}>
            لغو
          </Button>
          <Button variant="danger" onClick={deleteTodoHandler}>
            حذف
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default DeleteModal;
