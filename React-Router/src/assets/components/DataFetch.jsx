import { useEffect, useState } from 'react';
import axios from 'axios';
import {
    QueryClient,
    QueryClientProvider,
    useQuery
} from '@tanstack/react-query';

export default function DataFetch() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;

        axios.get('https://jsonplaceholder.typicode.com/data')
            .then((response) => {
                if (active) {
                    setData(response.data);
                }
            })
            .catch((requestError) => {
                if (active) {
                    setError(requestError);
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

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


// TanStack: React-Router/src/assets/components/DataFetch.jsx
// The TanStack is the more optimised one to fetch data

const queryClient = new QueryClient();

function StudentsList() {
    const { data, isLoading, error } = useQuery({
        queryKey: ['students'],
        queryFn: async () => {
            const response = await axios.get('https://jsonplaceholder.typicode.com/data');
            return response.data;
        }
    });

    if (isLoading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }

    return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

export function Students() {
    return (
        <QueryClientProvider client={queryClient}>
            <StudentsList />
        </QueryClientProvider>
    );
}