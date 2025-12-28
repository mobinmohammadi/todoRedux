import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../src/redux/Todo.slice"
export const store = configureStore({
    reducer : {
        todos : todoReducer
    }
})