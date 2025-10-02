import React, { useMemo } from "react";

const UseMemoHook = () => {
    const [num, setNum] = React.useState(1);

    const calculate = useMemo(() => {
        let total = 0;
        for (let i = 0; i < 1e6; i++) {
            total += num;
        }
        return total;
    }, [num]);

    return (
        <>
            <h2>useMemoHook:</h2>
            <input value={num} type="number" onChange={(e) => setNum(+e.target.value)} />
            <p>Result : {calculate}</p>
        </>
    );
}

export default UseMemoHook;