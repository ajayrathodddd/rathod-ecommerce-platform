
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import { Container } from "react-bootstrap";
import Home from "./components/Home";
import Footer from "./components/Footer";

import SignupScreen from "./components/screens/SignupScreen";
import LoginScreen from "./components/screens/LoginScreen";
import ProductDetails from "./components/screens/ProductDetails";
import CartScreen from "./components/screens/CartScreen";
import ShippingScreen from "./components/screens/ShippingScreen";
import PlaceOrderScreen from "./components/screens/PlaceOrderScreen";
import PaymentScreen from "./components/screens/PaymentScreen";
import OrderScreen from "./components/screens/OrderScreen";
import ProductListScreen from "./components/screens/ProductListScreen";
import ProductEditScreen from "./components/screens/ProductEditScreen";
import OrderListScreen from "./components/screens/OrderListScreen";
import UserListScreen from "./components/screens/UserListScreen";
import UserEditScreen from "./components/screens/UserEditScreen";
import ProfileScreen from "./components/screens/ProfileScreen";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <main className="py-3">
        <Container>
          <Routes>
            {/* Public routes */}
            <Route
              path="/"
              element={
                <PublicRoute>
                  <LoginScreen />
                </PublicRoute>
              }
            />

            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginScreen />
                </PublicRoute>
              }
            />

            <Route
              path="/signup"
              element={
                <PublicRoute>
                  <SignupScreen />
                </PublicRoute>
              }
            />

            {/* Protected user routes */}
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfileScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/product/:id"
              element={
                <ProtectedRoute>
                  <ProductDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="/cart/:id?"
              element={
                <ProtectedRoute>
                  <CartScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <ShippingScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/placeorder"
              element={
                <ProtectedRoute>
                  <PlaceOrderScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/payment"
              element={
                <ProtectedRoute>
                  <PaymentScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/order/:id"
              element={
                <ProtectedRoute>
                  <OrderScreen />
                </ProtectedRoute>
              }
            />

            {/* Protected admin routes */}
            <Route
              path="/admin/userlist"
              element={
                <ProtectedRoute adminOnly>
                  <UserListScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/user/:id/edit"
              element={
                <ProtectedRoute adminOnly>
                  <UserEditScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/productList"
              element={
                <ProtectedRoute adminOnly>
                  <ProductListScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/product/:id/edit"
              element={
                <ProtectedRoute adminOnly>
                  <ProductEditScreen />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/orderlist"
              element={
                <ProtectedRoute adminOnly>
                  <OrderListScreen />
                </ProtectedRoute>
              }
            />

            {/* Unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>
      </main>

      <Footer />
    </BrowserRouter>
  );
}
