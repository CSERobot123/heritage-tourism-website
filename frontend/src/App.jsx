
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Districts from "./pages/Districts";
import PlaceDetails from "./pages/PlaceDetails";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./ProtectedRoute";

import "./index.css";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/districts" element={<Districts />} />
            <Route path="/place/:id" element={<PlaceDetails />} />
            <Route path="/login" element={<AdminLogin />} />
            <Route
  path="/admin"
  element={
    <ProtectedRoute>
      <Admin />
    </ProtectedRoute>
  }
/>
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
