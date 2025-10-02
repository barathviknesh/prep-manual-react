import React, { useState } from "react";

const CounterCmp = () => {

    const [count, setCount] = useState(0);

    return (
        <>
            <h1>Counter Component</h1>
            <button onClick={() => { setCount(c => c + 1) }}>increment</button>
            {count}
            <button onClick={() => { setCount(c => c - 1) }}>decrement</button>
        </>

    )


}


export default CounterCmp;
