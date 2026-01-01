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
  isLoadingAdd: boolean;
  isLoadingEdite: boolean;
  isLoadingDelete: boolean;
  isLoadingFetch: boolean;
}
const initialState: ITodoInterface = {
  todos: [],
  isLoadingFetch: false,
  isLoadingAdd: false,
  isLoadingEdite: false,
  isLoadingDelete: false,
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

export const editTodo = createAsyncThunk<Todo, Todo>(
  "users/editTodo",
  async (data: Todo, thunkAPI) => {
    try {
      const response = await TodoService.update(data.id, data);
      console.log("response ==> ", response);
      thunkAPI.dispatch(fetchTodo());
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
);

export const deleteTodo = createAsyncThunk<Todo, Todo>(
  "users/deleteTodo",
  async (id, thunkAPI) => {
    try {
      const response = await TodoService.delete(id);
      console.log("response ==> ", response);
      thunkAPI.dispatch(fetchTodo());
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
      .addCase(fetchTodo.pending, (state, action) => {
        state.isLoadingFetch = true;
      })

      .addCase(fetchTodo.fulfilled, (state, action) => {
        state.todos = action.payload;
        state.isLoadingFetch = false;
        console.log(action.payload);
      })
      .addCase(fetchTodo.rejected, (state, action) => {});

    builder
      .addCase(addTodo.pending, (state, action) => {
        state.isLoadingAdd = true;
      })

      .addCase(addTodo.fulfilled, (state, action) => {
        state.isLoadingAdd = false;
        state.todos.push(action.payload);
      });

    builder
      .addCase(editTodo.pending, (state, action) => {
        state.isLoadingEdite = true;
      })

      .addCase(editTodo.fulfilled, (state, action) => {
        state.isLoadingEdite = false;
      });

    builder
      .addCase(deleteTodo.pending, (state) => {
        state.isLoadingDelete = true;
      })

      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.isLoadingDelete = false;
        console.log("حذف شد تودو");
      })

      .addCase(deleteTodo.rejected, (state, action) => {
        state.isLoadingDelete = false;
        
      });
  },
});

export default todoSlicer.reducer;
