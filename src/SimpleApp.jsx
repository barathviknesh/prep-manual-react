import React, { lazy, Suspense } from 'react';
import {
    createBrowserRouter,
    RouterProvider,
    Outlet
} from "react-router-dom";
import Layout from './Layout';
import HomePage from './pages/HomePage';
const About = lazy(() => import('./pages/AboutPage'))
const Contact = lazy(() => import('./pages/ContactPage'))
import ErrorThrower from './ErrorThrower';
const TableDemo = lazy(()=> import('./TableDemo'));
import { RouterErrorBoundary } from './ErrorBoundary';

function SimpleApp() {
    // Create a router with the createBrowserRouter function
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            // This errorElement will catch any errors in this route or its children
            errorElement: <RouterErrorBoundary />,
            children: [
                {
                    index: true,
                    element: <HomePage />
                },
                {
                    path: "about",
                    element: <Suspense fallback={<div>Loading About page...</div>}>
                        <About />
                    </Suspense>
                },
                {
                    path: "contact",
                    element: <Suspense fallback={<div>Loading Contact...!</div>}>
                        <Contact />
                    </Suspense>
                },
                {
                    path: "error-test",
                    element: <ErrorThrower />
                },
                {
                    path: "table",
                    element: <Suspense fallback={<div>Loading TAble....!</div>}>
                        <TableDemo />
                        </Suspense>
                }
            ]
        }
    ]);

    // Use RouterProvider to render the router
    return <RouterProvider router={router} />;
}

export default SimpleApp;
