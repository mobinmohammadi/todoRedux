import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { Todo as TodoService } from "./../../api/services/Todo/Todo";

// interface Todo {
//   id: `${string}-${string}-${string}-${string}-${string}`;
//   title: string;
//   difficulty: "کم" | "متوسط" | "زیاد";
//   completed: boolean;
// }

interface ITodoInterface {
  todos: Todo[];
  isLoading: boolean;
}
const initialState: ITodoInterface = {
  todos: [],
  isLoading: false,
};

export const fetchTodo = createAsyncThunk<Todo[]>(
  "users/fetchTodo",
  async () => {
    try {
      const response = await TodoService.get();
      return response.data;
    } catch (error) {
      console.log(error);
      return [];
    }
  }
);

export const addTodo = createAsyncThunk<Todo, Todo>(
  "users/addTodo",
  async (data: Todo) => {
    try {
      const response = await TodoService.create(data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
);

const todoSlicer = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodo.fulfilled, (state, action) => {
        state.todos = action.payload;
        console.log(action.payload);
      })
      .addCase(fetchTodo.rejected, (state, action) => {
        console.log(action.payload);
      });

    builder
      .addCase(addTodo.pending, (state, action) => {
        state.isLoading = true;
      })

      .addCase(addTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.todos.push(action.payload);
      });
  },
});

export default todoSlicer.reducer;
