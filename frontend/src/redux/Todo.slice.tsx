import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Todo } from "./../../api/services/Todo/Todo";

interface Todo {
  id: number;
  title: string;
  difficulty: "کم" | "متوسط" | "زیاد";
  completed: boolean;
}

interface ITodoInterface {
  todos: Todo[];
  loading: false;
}
const initialState: ITodoInterface = {
  todos: [],
  loading: false,
};

export const fetchTodo = createAsyncThunk("users/fetchTodo", async () => {
  const response = await Todo.get();
  console.log(response.data);

  return response.data;
});

const todoSlicer = createSlice({
  name: "todos",
  initialState,
  reducers: {
    AddTodo: (state, action) => {
      state.todos.push(action.payload);
      console.log(state.todos);
    },
  },
  extraReducers: (builder) => {},
});

export default todoSlicer.reducer;

export const { AddTodo  } = todoSlicer.actions;
