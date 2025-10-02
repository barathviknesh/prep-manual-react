import React, { useCallback } from "react";


const Child = ({ onClick }) => {
    return <button onClick={onClick}>CLICK</button>
}

const UseCallbackHook = () => {

    const [count, setCount] = React.useState(0);
    const handleChange = useCallback(()=> setCount(c => c + 1), []); 

    return (
        <>
            <h2>useCallbackHook:</h2>
            <Child onClick={() => handleChange()} />
            <p>{count}</p>
        </>
    )

};


export default UseCallbackHook;