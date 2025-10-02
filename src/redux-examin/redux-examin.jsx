import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, incrementByFive, decrement, reset } from "./reducer"

const ReduxExamin = () => {

    const dispatch = useDispatch();
    const count = useSelector((state) => state.counter.value);

    return <>
        <h2>Redux Toolkit Examin: {count}</h2>
        <button onClick={() => dispatch(increment())}>increment</button>
        <button onClick={() => dispatch(decrement())}>decrement</button>
        <button onClick={() => dispatch(incrementByFive(5))}>increment by 5</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
    </>

}

export default ReduxExamin;