import React from "react";

const CustomHooks = (initialvalue = 0) => {
    const [count, setCount] = React.useState(initialvalue);
    const inc = () => setCount(c => c + 1);
    const dec = () => setCount(c => c - 1);
    return { count, inc, dec };
}

const CustomHookCounter = () => {

    const { count, inc, dec } = CustomHooks();

    return <>
    <h2>Custom Hook Counter: </h2>
        <button onClick={() => dec()}>-</button>
        {count}
        <button onClick={() => inc()}>+</button>
    </>

}

export default CustomHookCounter;