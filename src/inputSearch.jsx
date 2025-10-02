import React from 'react';
import { useNavigate } from 'react-router-dom';
const InputSearchCmp = (props) => {
    const [inputValue, setInputValue] = React.useState('');
    const [data, setData] = React.useState([]);

    const countries = ['apple', 'banana', 'orange', 'grape'];

    const filterSearchValue = (co, searched) => {

        console.log(co, searched);

        let filteredValue = co.filter((item) => { return item.includes(searched) })

        setData(filteredValue)

    };

    React.useEffect(() => {

        filterSearchValue(countries, inputValue);

    }, [inputValue])

    const navigate = useNavigate();


    // console.log(filterSearchValue(countries, "test1"), 'filterSearchValue');
    return (
        <div className='App'>
            <button onClick={() => navigate("/about")}>NAVIGATE</button>
            <input
                name='search'
                value={inputValue}
                onChange={e => {
                    setInputValue(e.target.value);
                }}
            />
            {data?.map((item, index) => {
                return <div key={item + index}>{item}</div>;
            })}
        </div>
    );
}

export default InputSearchCmp;
