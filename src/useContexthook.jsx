import React, { createContext, useContext } from "react";

const ThemeContext = createContext("light");


const Theme = ({}) => {

    const theme = useContext(ThemeContext);
    return <>
    <p>{theme}</p>
    </>
}

const UseContextHook = () => {

    return(
        <>
        <h2>UseContextHook: </h2>
        <ThemeContext.Provider value="dark">
         <Theme/>
        </ThemeContext.Provider>
        <h2>UseContext without Provider:</h2>
         <Theme/>
        </>
    )

};

export default UseContextHook