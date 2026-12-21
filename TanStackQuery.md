

# TanStack Query (React Query) – Revision Notes

## 1. What is TanStack Query?

TanStack Query (formerly React Query) is a library used in React applications to manage **server-state**.

It helps us:
- Fetch data from APIs.
- Cache API responses.
- Handle loading and error states.
- Automatically refetch stale data.
- Synchronize server data.
- Update server data using mutations.

**In simple words:** TanStack Query manages data fetching and caching from a backend server.

## 2. Why do we need TanStack Query?

Without TanStack Query, we generally use:
- `useState()` to store API data.
- `useEffect()` to trigger API requests.
- `fetch()` or Axios to communicate with the backend.
- Additional state to manage loading and errors.

With TanStack Query, much of this work is handled automatically.

### Without TanStack Query

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  axios.get('/api/students')
    .then(response => {
      setData(response.data);
      setLoading(false);
    })
    .catch(err => {
      setError(err);
      setLoading(false);
    });
}, []);
```

### With TanStack Query

```jsx
const { data, error, isLoading } = useQuery({
  queryKey: ['students'],
  queryFn: fetchStudents
});
```

## 3. Installation

Install TanStack Query and Axios:

```bash
npm install @tanstack/react-query axios
```

## 4. Important Concepts

### 4.1 QueryClient

QueryClient is the central manager responsible for managing queries and their cache.

```jsx
import { QueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient();
```

It manages:
- Cached data.
- Query configuration.
- Query state.
- Refetching and invalidation.

### 4.2 QueryClientProvider

QueryClientProvider makes the QueryClient available to child components.

```jsx
import { QueryClientProvider } from '@tanstack/react-query';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <StudentComponent />
    </QueryClientProvider>
  );
}
```

**Remember:** Components using TanStack Query hooks must be inside the provider.

### 4.3 useQuery()

`useQuery()` is used to fetch and manage server data.

```jsx
const result = useQuery({
  queryKey: ['students'],
  queryFn: fetchStudents
});
```

Two important properties:

**queryKey**
- A unique identifier for the query.
- Used to identify and manage cached data.

Examples:

```jsx
['students']
['teachers']
['courses']
['student', studentId]
```

**queryFn**
- A function responsible for fetching data.
- Usually returns a Promise.

```jsx
const fetchStudents = async () => {
  const response = await axios.get('/api/students');
  return response.data;
};
```

### 4.4 Important useQuery() return properties

| Property | Purpose |
|---|---|
| data | Fetched API response |
| error | Error information |
| isLoading | Initial loading state |
| isFetching | A fetch request is currently running |
| isSuccess | Query completed successfully |
| isError | Query failed |
| isPending | Query has no successful data yet |
| refetch | Manually trigger a refetch |

Note: `isLoading` in TanStack Query v5 represents the initial active fetch. `isPending` represents the pending query state, including when a query is disabled.

## 5. Complete Example – Fetch Students

```jsx
import React from 'react';

import {
  QueryClient,
  QueryClientProvider,
  useQuery
} from '@tanstack/react-query';

import axios from 'axios';

const queryClient = new QueryClient();

// API function
const fetchStudents = async () => {
  const { data } = await axios.get('/api/students');
  return data;
};

// Student component
function StudentList() {

  const {
    data,
    error,
    isLoading
  } = useQuery({
    queryKey: ['students'],
    queryFn: fetchStudents
  });

  if (isLoading) {
    return <p>Loading students...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h2>Student List</h2>

      {data?.map(student => (
        <p key={student.id}>
          {student.name}
        </p>
      ))}
    </div>
  );
}

// App component
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <StudentList />
    </QueryClientProvider>
  );
}

export default App;
```

## 6. Query Caching

Caching means temporarily storing previously fetched data so it can be reused.

Example:

1. User opens the Student page.
2. TanStack Query fetches student details.
3. Response is stored in the query cache.
4. User navigates to another page.
5. User returns to the Student page.
6. Cached data can be displayed immediately while a background refetch may happen.

### staleTime

`staleTime` defines how long fetched data is considered fresh.

```jsx
useQuery({
  queryKey: ['students'],
  queryFn: fetchStudents,
  staleTime: 1000 * 60 * 5
});
```

Here, data is considered fresh for 5 minutes.

### gcTime

`gcTime` controls how long inactive cached data remains before garbage collection.

```jsx
useQuery({
  queryKey: ['students'],
  queryFn: fetchStudents,
  gcTime: 1000 * 60 * 10
});
```

Here, inactive cached data can remain for 10 minutes.

**Difference:**

- `staleTime`: How long is the data considered fresh?
- `gcTime`: How long is inactive cached data retained?

## 7. useMutation()

`useMutation()` is used to perform operations that modify server data.

Common examples:
- POST – Create data.
- PUT/PATCH – Update data.
- DELETE – Remove data.

Example: Adding a student.

```jsx
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

function AddStudent() {

  const mutation = useMutation({
    mutationFn: async (student) => {
      const response = await axios.post(
        '/api/students',
        student
      );

      return response.data;
    }
  });

  const handleAdd = () => {
    mutation.mutate({
      name: 'Shiva'
    });
  };

  return (
    <div>
      <button onClick={handleAdd}>
        Add Student
      </button>

      {mutation.isPending && <p>Adding...</p>}

      {mutation.isSuccess && <p>Student added!</p>}

      {mutation.isError && <p>Failed to add student</p>}
    </div>
  );
}
```

**Remember:**

- `useQuery()` → Fetch data.
- `useMutation()` → Create, update or delete data.

## 8. invalidateQueries()

After updating server data, the cached data might become outdated.

`invalidateQueries()` marks matching cached queries as stale and normally triggers a refetch for active matching queries.

Example:

```jsx
const queryClient = useQueryClient();

const mutation = useMutation({
