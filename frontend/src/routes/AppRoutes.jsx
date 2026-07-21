import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/admin/Dashboard";

// Product Pages
import ProductDashboard from "../pages/admin/Products/ProductDashboard";
import AddProduct from "../pages/admin/Products/AddProduct";
import EditProduct from "../pages/admin/Products/EditProduct";
import CategoryDashboard from "../pages/admin/Categories/CategoryDashboard";


export default function AppRoutes(){

    return (

        <BrowserRouter>

            <Routes>


                {/* Website Home */}
                <Route
                    path="/"
                    element={<MainLayout />}
                >

                    <Route
                        index
                        element={<h1>Welcome to Lavenza</h1>}
                    />

                </Route>



                {/* Login */}
                <Route
                    path="/login"
                    element={<Login />}
                />



                {/* Admin Panel */}
                <Route
                    path="/admin"
                    element={<AdminLayout />}
                >


                    {/* Dashboard */}
                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />



                    {/* Products */}
                    <Route
                        path="products"
                        element={<ProductDashboard />}
                    />


                    {/* Add Product */}
                    <Route
                        path="products/add"
                        element={<AddProduct />}
                    />


                    {/* Edit Product */}
                    <Route
                        path="products/edit/:id"
                        element={<EditProduct />}
                    />
                    {/* Categories */}
                    <Route
                        path="categories"
                        element={<CategoryDashboard />}
                    />

                </Route>



            </Routes>

        </BrowserRouter>

    );

}