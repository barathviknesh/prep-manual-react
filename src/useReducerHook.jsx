import React, { useReducer } from "react";


const UseReducerHook = () => {

    const reducer = (state, action) => {
        switch (action.type) {
            case "inc": return state + 1
            case "dec": return state - 1
            default: return state
        }
    }

    const [count, dispatch] = useReducer(reducer, 0)

    return (
        <>
            <h2>UseReducerHook:</h2>
            <button onClick={() => dispatch({ type: "dec" })}>-</button>
            <span>{count}</span>
            <button onClick={() => dispatch({ type: "inc" })}>+</button>
        </>
    )


}

export default UseReducerHook