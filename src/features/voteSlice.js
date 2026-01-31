import { createSlice } from "@reduxjs/toolkit";

const voteSlice = createSlice({
    name: "vote",
    initialState: {},
    reducers: {
        upVote(state, action){
            const id = action.payload;
            state[id] = (state[id] || 0) + 1;
        },
        downVote(state, action){
            const id = action.payload;
            state[id] = (state[id] || 0) - 1;
        }
    }
});

export const {upVote, downVote} = voteSlice.actions;
export default voteSlice.reducer;