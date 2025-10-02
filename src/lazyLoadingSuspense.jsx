import React, { Suspense, lazy } from "react";


const BigCmp = lazy(() => import("./carsouel"));


const LaSu = ({images}) => {

    return (
        <>
        <Suspense fallback={<div>Loading...!</div>}>
            <BigCmp images={images}/>
        </Suspense>
        </>
    )
}


export default LaSu;