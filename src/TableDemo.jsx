import React, { useState } from 'react';

function TableDemo() {
    // Generate 100 dummy data records for pagination practice
    const generateDummyData = () => {
        const data = [];
        const firstNames = ['John', 'Sarah', 'Mike', 'Lisa', 'David', 'Emma', 'James', 'Olivia', 'Daniel', 'Sophia'];
        const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Wilson', 'Taylor'];
        const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'];
        const occupations = ['Engineer', 'Designer', 'Developer', 'Manager', 'Analyst', 'Teacher', 'Doctor', 'Lawyer', 'Accountant', 'Consultant'];
        
        for (let i = 1; i <= 100; i++) {
            data.push({
                id: i,
                name: `${firstNames[i % 10]} ${lastNames[Math.floor(i / 10) % 10]}`,
                age: 20 + (i % 30), // Ages from 20 to 49
                city: cities[i % 10],
                occupation: occupations[i % 10]
            });
        }
        
        return data;
    };
    
    const tableData = generateDummyData();

    // 1. Basic pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    
    // 2. Calculate which rows to display
    const indexOfLastRow = currentPage * rowsPerPage;
    const indexOfFirstRow = indexOfLastRow - rowsPerPage;
    const currentRows = tableData.slice(indexOfFirstRow, indexOfLastRow);
    
    // 3. Calculate total pages
    const totalPages = Math.ceil(tableData.length / rowsPerPage);
    
    // Handle page changes
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };
    
    // Handle rows per page change
    const handleRowsPerPageChange = (e) => {
        setRowsPerPage(parseInt(e.target.value, 10));
        setCurrentPage(1); // Reset to first page when changing rows per page
    };

    return (
        <div>
            <h2>Table with Pagination</h2>
            
            {/* Simple rows per page selector */}
            <div>
                <label>
                    Rows per page:
                    <select 
                        value={rowsPerPage} 
                        onChange={handleRowsPerPageChange}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                    </select>
                </label>
            </div>

            {/* Table with data */}
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>Occupation</th>
                    </tr>
                </thead>
                <tbody>
                    {currentRows.map(person => (
                        <tr key={person.id}>
                            <td>{person.id}</td>
                            <td>{person.name}</td>
                            <td>{person.age}</td>
                            <td>{person.city}</td>
                            <td>{person.occupation}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            {/* Pagination controls with page number buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '20px 0' }}>
                <button 
                    onClick={() => handlePageChange(currentPage - 1)} 
                    disabled={currentPage === 1}
                >
                    Previous
                </button>
                
                {/* Five pagination buttons */}
                {(() => {
                    const pageButtons = [];
                    let startPage = Math.max(1, currentPage - 2);
                    let endPage = Math.min(totalPages, startPage + 4);
                    
                    // Adjust start page if we're near the end
                    if (endPage - startPage < 4) {
                        startPage = Math.max(1, endPage - 4);
                    }
                    
                    for (let i = startPage; i <= endPage; i++) {
                        pageButtons.push(
                            <button 
                                key={i}
                                onClick={() => handlePageChange(i)}
                                style={{
                                    fontWeight: currentPage === i ? 'bold' : 'normal',
                                    backgroundColor: currentPage === i ? '#e0e0e0' : 'white',
                                    minWidth: '30px'
                                }}
                            >
                                {i}
                            </button>
                        );
                    }
                    return pageButtons;
                })()}
                
                <button 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>
            </div>
            
            <div>
                Showing {indexOfFirstRow + 1}-{Math.min(indexOfLastRow, tableData.length)} of {tableData.length} records
            </div>


            <div style={{ "margin": "40px" }}>

                <table border="1" cellPadding="10" cellSpacing="0">
                    <thead>
                        <tr>
                            <th>one</th>
                            <th>two</th>
                            <th>three</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>2</td>
                            <td>3</td>
                        </tr>
                    </tbody>
                </table>


            </div>

            <div style={{ marginTop: '20px' }}>
                <h3>Table Features to Learn:</h3>
                <ul>
                    <li>Basic HTML table structure (table, thead, tbody, tr, th, td)</li>
                    <li>Mapping array data to table rows</li>
                    <li>Using keys for list items</li>
                    <li>Simple styling with HTML attributes</li>
                </ul>
            </div>
        </div>
    );
}

export default TableDemo;
