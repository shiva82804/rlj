# React Router -- Revision Notes

## 1. What is React Router?

**React Router** is a library used in React applications to navigate
between different pages or views without performing a full browser-page
reload during normal client-side navigation.

It connects a URL path to the React component that should be displayed.

Example URLs:

  URL            Component
  -------------- -----------
  `/`            Home
  `/about`       About
  `/contact`     Contact
  `/dashboard`   Dashboard

## 2. Why do we need React Router?

A React application can contain multiple views. React Router helps us:

-   Navigate between views.
-   Display a component based on the current URL.
-   Create dynamic routes, such as `/users/10`.
-   Build nested routes.
-   Navigate programmatically.
-   Protect routes that require authentication.

## 3. Frontend routing vs. backend routing

A typical web application can have both frontend and backend routes.
They have different responsibilities.

  -----------------------------------------------------------------------
  Frontend routing                    Backend routing
  ----------------------------------- -----------------------------------
  Controls which UI component is      Controls which server-side
  displayed.                          operation handles a request.

  Commonly handled by React Router.   Commonly handled by Express, Flask,
                                      Django, etc.

  Example: `/dashboard`               Example: `/api/employees`

  Runs in the browser.                Runs on the server.
  -----------------------------------------------------------------------

**Remember:** - Frontend route: What should the user see? - Backend
route: What should the server do?

Example: - React Router displays the `Dashboard` component at
`/dashboard`. - React makes a request to `GET /api/employees`. - Express
handles that API route, retrieves employee data, and sends a response. -
React displays the returned data.

## 4. What is a Single Page Application (SPA)?

A **Single Page Application (SPA)** initially loads one HTML document
and updates the displayed content as the user navigates.

An SPA can have many URLs and views. "Single page" does not mean the
website has only one screen.

During normal client-side navigation: 1. The user clicks a navigation
link. 2. React Router updates the URL. 3. It matches the URL to a route.
4. React displays the matching component. 5. The browser does not
perform a full-page reload.

Other common web application approaches include: - **MPA (Multi Page
Application):** navigation commonly requests a separate HTML document. -
**SSR (Server-Side Rendering):** HTML is rendered on the server. - **SSG
(Static Site Generation):** pages are generated ahead of time.

These describe different application/rendering approaches; they are not
all mutually exclusive.

## 5. Requirements for basic routing

You need: 1. A React application. 2. A routing library. 3. React
components for the views/pages. 4. A router to enable navigation. 5.
Route definitions that connect paths to components. 6. Links or another
navigation method.

### Install React Router

For the package used in this project:

``` bash
npm install react-router-dom
```

If Vite reports that it cannot resolve `react-router-dom`, check that
you ran the install command from the project directory and that the
installation completed.

## 6. Important React Router components

  Component         Purpose
  ----------------- ----------------------------------------------------------
  `BrowserRouter`   Enables browser-based routing using the URL.
  `Routes`          Groups route definitions and selects the matching route.
  `Route`           Connects a path to the element to render.
  `Link`            Navigates to another route without a full-page reload.
  `NavLink`         A navigation link that can identify the active route.

Other useful APIs: - `useNavigate()` -- navigate from code, such as
after a successful login. - `useParams()` -- read dynamic URL
parameters.

> Note: This revision example uses the `react-router-dom` import style.
> Follow the package and import conventions used by your installed React
> Router version.

## 7. Practical example: create three routes

Suggested project structure:

``` text
src/
  pages/
    Home.jsx
    About.jsx
    Contact.jsx
  App.jsx
  main.jsx
```

### Home.jsx

``` jsx
function Home() {
  return <h1>Welcome to Home Page</h1>;
}

export default Home;
```

### About.jsx

``` jsx
function About() {
  return <h1>This is About Page</h1>;
}

export default About;
```

### Contact.jsx

``` jsx
function Contact() {
  return <h1>Contact Us</h1>;
}

export default Contact;
```

### App.jsx

``` jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
```

### How this code works

For this route:

``` jsx
<Route path="/about" element={<About />} />
```

-   `path="/about"` is the URL path to match.
-   `element={<About />}` is the React component to render.
-   When the URL matches `/about`, React Router renders `About`.

This link:

``` jsx
<Link to="/about">About</Link>
```

takes the user to `/about` using client-side navigation.

Run the Vite application with:

``` bash
npm run dev
```

## 8. How frontend and backend work together

Example: Student Management System.

1.  The user visits `/students`.
2.  React Router displays the `Students` component.
3.  The component requests data from the backend, for example
    `GET /api/students`.
4.  Express handles `/api/students`.
5.  Express may retrieve records from a database.
6.  The backend sends the data in its response.
7.  React displays the student records.

Example Express API route:

``` javascript
app.get("/api/students", (req, res) => {
  res.json([
    { id: 1, name: "Shiva" },
    { id: 2, name: "Rahul" }
  ]);
});
```

The frontend page route `/students` and backend API route
`/api/students` serve different purposes.

## 9. Common mistakes

-   **Package not found:** install the package used by your import
    statement.
-   **Incorrect import path:** check the folder names, file names, and
    relative paths.
-   **Wrong route path:** make sure the URL matches the `path` in the
    `Route`.
-   **Using an anchor for internal navigation:** prefer `Link` or
    `NavLink` for React Router navigation.
-   **Direct URL refresh fails:** configure the production web server to
    serve the SPA entry HTML for frontend routes.
-   **Router nested inside another router:** normally use one top-level
    browser router for the application.

## 10. What to learn next

Study these topics in order:

1.  Basic routing -- `BrowserRouter`, `Routes`, `Route`.
2.  Navigation -- `Link` and `NavLink`.
3.  Dynamic routing -- paths such as `/users/:id`.
4.  URL parameters -- `useParams()`.
5.  Programmatic navigation -- `useNavigate()`.
6.  Nested routes.
7.  Protected routes and authentication.
8.  Not-found (404) routes.

## 11. Quick self-test

Try answering before checking your notes.

1.  What is the purpose of React Router?
2.  What is the difference between frontend routing and backend routing?
3.  What does SPA stand for?
4.  What is the purpose of `BrowserRouter`?
5.  What is the difference between `Routes` and `Route`?
6.  Why do we use `Link` instead of a normal anchor for internal
    navigation?
7.  Which component is rendered by this route?

``` jsx
<Route path="/about" element={<About />} />
```

8.  Which backend route might return student data for a Students page?

### Answers

1.  It maps URL paths to React views and enables client-side navigation.
2.  Frontend routing selects the UI; backend routing handles server
    requests and operations.
3.  Single Page Application.
4.  It enables browser-based routing.
5.  `Routes` groups route definitions; `Route` defines one path and its
    element.
6.  `Link` performs client-side navigation without a full-page reload.
7.  The `About` component.
8.  For example, `GET /api/students`.

------------------------------------------------------------------------

## One-minute revision

-   **React:** builds the user interface.
-   **React Router:** manages frontend navigation.
-   **BrowserRouter:** enables browser routing.
-   **Routes:** groups route definitions.
-   **Route:** maps a URL path to a component.
-   **Link:** navigates between routes.
-   **Express/Flask/Django:** can handle backend API routes.
-   **SPA:** one initial HTML document with dynamically updated views.
