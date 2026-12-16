import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EPriority } from "../../models/enum";
import { TTask } from "../../models/types";
import { taskList } from "../../serverData/taskList";


type TTodoSlice={
    todos: TTask[]
    priority: EPriority
}

const initialState:TTodoSlice={
    todos: taskList,
    priority: EPriority.MEDIUM
}

const todosSlice=createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTask(state, action: PayloadAction<Omit<TTask, "id" | "progress">>){
            const newTask: TTask={
                ...action.payload,
                id: Date.now(),
                progress: 0
            }
            state.todos.unshift(newTask)
        },

        deleteTask(state, action: PayloadAction<number>){
            state.todos=state.todos.filter((i)=>i.id!==action.payload)
        },

        editTask(state, action: PayloadAction<TTask>){
            const index=state.todos.findIndex((t)=>t.id===action.payload.id)
            if(index!==-1){
                state.todos[index]={...state.todos[index], ...action.payload}
            }
        }

    }
})


export const {
        addTask, 
        deleteTask, 
        editTask
    }=todosSlice.actions

export default todosSlice.reducer




