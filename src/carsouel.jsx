import React from "react";



const CarsouelCmp = ({ images = [] }) => {

    const img = images;

    const [currentImgIndx, setCurrentImgIndx] = React.useState(0);

    const prev = () => {
        if (currentImgIndx === 0) {
            setCurrentImgIndx(img.length - 1)
            return
        }
        setCurrentImgIndx(currentImgIndx - 1)
    };
    
    const nxt = () => {
        if (currentImgIndx === img.length - 1) {
            setCurrentImgIndx(0)
            return
        }
        setCurrentImgIndx(currentImgIndx + 1)
    }

    return (<>
        <div>
            {<img src={img[currentImgIndx]} style={{ height: "500px", width: "650px", objectFit: "contain" }} />}
            <button onClick={() => prev()}>Prev</button>
            <button onClick={() => nxt()}>Nxt</button>

        </div>
    </>)


}

export default CarsouelCmp;