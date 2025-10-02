import { createSlice } from "@reduxjs/toolkit";
import { incrementAction, decrementAction, resetAction, incrementByFiveAction } from "./action";


const CounterSlice = createSlice({
    name: "counter",
    initialState: {
        value: 0
    },
    reducers: {
        increment: incrementAction,
        decrement: decrementAction,
        reset: resetAction,
        incrementByFive: incrementByFiveAction
    }
});


export const { increment, decrement, incrementByFive, reset } = CounterSlice.actions;
export const CounterReducer = CounterSlice.reducer;
