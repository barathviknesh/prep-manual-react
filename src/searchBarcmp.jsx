import react from 'react';


const SearchBarCmp = ({ items }) => {

    const [searchTerm, setSearchTerm] = react.useState("");


    const filterItems = items.filter((item) => {
        return item.toLowerCase().includes(searchTerm.toLowerCase());
    })

    return (
        <>
        <h2>Search Cmp</h2>
            <input type='text' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            <ui>
                {filterItems.map((i) => <li>{i}</li>)}
            </ui>
        </>
    )
}



export default SearchBarCmp;