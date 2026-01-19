import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NewListingPage from "./pages/NewListingPage";
import ListingDetailPage from "./pages/ListingDetailPage";
import MyAdsPage from "./pages/MyAdsPage";
import EditListingPage from "./pages/EditListingPage";
import AdminPage from "./pages/AdminPage";

import RequireAuth from "./components/RequireAuth";
import RequireAdmin from "./components/RequireAdmin";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/listing/:id" element={<ListingDetailPage />} />

            {/* Protected routes (user login required) */}
            <Route
              path="/new-listing"
              element={
                <RequireAuth>
                  <NewListingPage />
                </RequireAuth>
              }
            />

            <Route
              path="/my-ads"
              element={
                <RequireAuth>
                  <MyAdsPage />
                </RequireAuth>
              }
            />

            <Route
              path="/edit-listing/:id"
              element={
                <RequireAuth>
                  <EditListingPage />
                </RequireAuth>
              }
            />

            {/* Admin route */}
            <Route
              path="/admin"
              element={
                <RequireAdmin>
                  <AdminPage />
                </RequireAdmin>
              }
            />
          </Routes>
        </main>

        {/* Common footer for all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;