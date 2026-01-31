import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    list: [
        {id: 1, title: "Belajar React", user: "Ardha"},
        {id: 2, title: "Belajar Redux", user: "Riffi"},
        {id: 3, title: "Belajar Routing", user: "Ana"}
    ],
    selectedUser: "All"
};

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        setSelectedUser(state, action){
            state.selectedUser = action.payload;
        }
    }
});

export const {setSelectedUser} = todoSlice.actions;
export default todoSlice.reducer;