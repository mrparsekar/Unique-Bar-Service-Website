import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Home from "./pages/user/Home";
import OurStory from "./pages/user/OurStory";
import Gallery from "./pages/user/Gallery";
import Contact from "./pages/user/Contact";
import AdminLogin from "./pages/admin/AdminLogin";
import RequireAdmin from "./pages/admin/RequireAdmin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminClients from "./pages/admin/AdminClients";
import AdminDrinks from "./pages/admin/AdminDrinks";
import AdminGallery from "./pages/admin/AdminGallery";
import AdminEnquiries from "./pages/admin/AdminEnquiries";
import AdminLayout from "./pages/admin/AdminLayout";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="app-root">
      {!isAdminRoute && <Navbar />}

      {/* Page content */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <RequireAdmin>
                <AdminDashboard />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <RequireAdmin>
                <AdminBookings />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/clients"
            element={
              <RequireAdmin>
                <AdminClients />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/drinks"
            element={
              <RequireAdmin>
                <AdminDrinks />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/gallery"
            element={
              <RequireAdmin>
                <AdminGallery />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/enquiries"
            element={
              <RequireAdmin>
                <AdminLayout>
                  <AdminEnquiries />
                </AdminLayout>
              </RequireAdmin>
            }
          />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default App;
