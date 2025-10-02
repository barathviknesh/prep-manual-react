import React, {useRef} from "react";




const UseRefHooks = () => {

    const inputRef = useRef();


    return (
        <>
        <h2>UseRef Hook : </h2>
        <input ref={inputRef}/>
        <button onClick={()=> inputRef.current.focus()}>CLICK</button>
        </>
    )

}

export default UseRefHooks;