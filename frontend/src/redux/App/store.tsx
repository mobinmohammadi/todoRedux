import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../Todo.slice"
export const store = configureStore({
    reducer : {
        todoArray : todoReducer
    }
})


export type AppDispatch  = typeof store.dispatch