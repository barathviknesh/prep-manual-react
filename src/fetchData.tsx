import React from "react";




const FetchData = () => {

    const [data, setData] = React.useState(null);

    React.useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(data => {
                console.log('Fetched data:', data);
                setData(data[0]);
            }).catch(error => {
                console.error('Error fetching data:', error);
            });
    }, []);


    return (
        <div>
            <h1>Fetch Data Component</h1>
            <p>This component will handle data fetching.</p>
            {JSON.stringify(data)}
        </div>
    );
}

export default FetchData;