import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from '../Layout'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import Shop from '../pages/Shop'
import Blog from '../pages/Blog'
import About from '../pages/About'
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'

const MainRouting = () => {
    let allRouters = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    path: "/",
                    element: <Home />
                },
                {
                    path: "/blogs",
                    element: <Blog />
                },
                {
                    path: "/about",
                    element: <About />
                },
                {
                    path: "/auth/shop",
                    element: <Shop />
                },
                {
                    path: ":id",
                    element: <ProductDetails />
                },
                {
                    path: "/contact-us",
                    element: <Contact />
                },
                {
                    path: "/auth/cart",
                    element: <Cart />
                },


            ]
        }
    ])
    return (
        <RouterProvider router={allRouters} />
    )
}

export default MainRouting