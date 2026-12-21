import { useState, useEffect } from 'react';

export default function DataFetch() {
    // const [data,setData] = useState(null);
    // const [loading,setLoading] = useState(true);
    // const [error,setError] = useState(null);   

    // useEffect(() => {
    //     fetch('https://jsonplaceholder.typicode.com/data')
    //     .then((response) =>{
    //         if(!response.ok){
    //             throw new Error('Network response was not ok');
    //         }
    //         return response.json();
    //     })
    //     //The above code fetches data from an API endpoint and handles the response. If the response is not ok, it throws an error. If the response is ok, it converts the response to JSON format.
    //     .then((data) => {
    //         setData(data);
    //         setLoading(false);
    //     })
    //     .catch((error) => {
    //         setError(error);
    //         setLoading(false);
    //     });
    // },[]);

    axios.get('https://jsonplaceholder.typicode.com/data')
    .then((response) => {
        setData(response.data); 
    })
    .catch((error) => {
        setError(error);
    });
    
    return (
        <div>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}        
            {data && (
                <div>
                    <h1>Fetched Data:</h1>
                    <pre>{JSON.stringify(data, null, 2)}</pre>  
                </div>
            )}
        </div>
    );
}


//The above code is one of the way to fetch 

//Using Axios library to fetch data from an API endpoint. It uses the useEffect hook to perform the fetch operation when the component mounts. The fetched data is stored in the state using useState, and loading and error states are also managed. The component renders different UI elements based on the loading, error, and data states.
