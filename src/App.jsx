import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "@/Layout";

import Home from "@/pages/Home";
import Shop from "@/pages/Shop";
import Product from "@/pages/Product";
import Cart from "@/pages/Cart";
import Admin from "@/pages/Admin";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Layout currentPageName="home">
              <Home />
            </Layout>
          }
        />

        <Route
          path="/shop"
          element={
            <Layout currentPageName="shop">
              <Shop />
            </Layout>
          }
        />

        <Route
          path="/product/:id"
          element={
            <Layout currentPageName="product">
              <Product />
            </Layout>
          }
        />

        <Route
          path="/cart"
          element={
            <Layout currentPageName="cart">
              <Cart />
            </Layout>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
