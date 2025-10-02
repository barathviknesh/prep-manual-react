import React from "react";



const StarRatingCmp = ({ Rating = 5}) => {

    const [starValue, setStarValue] = React.useState(0);

    return (
        <>
        <div style={{display: "flex"}}>
            {[...Array(Rating)].map((R, index) => <div onClick={()=> setStarValue(index)} id={R} style={{color: starValue >= index ? "gold" : "grey", fontSize: "50px"}}>★</div>)}
        </div>
        </>
    )

}

export default StarRatingCmp