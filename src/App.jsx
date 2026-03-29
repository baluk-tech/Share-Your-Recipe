import React from "react";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import { Routes, Route } from "react-router";
import LoginPage from "./Components/Loginpage";
import Forgotpassword from "./Components/Forgotpassword";
import Signup from "./Components/Signup";
import Explorerecipe from "./Components/Explorerecipe";
import "@fontsource-variable/inter";
import Viewrecipe from "./Components/Viewrecipe";
import Addrecipe from "./Components/Addrecipe";
import UserLayout from "./layouts/UserLayout";

function App() {
  return (
    <div>
      <Routes>
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgotpassword" element={<Forgotpassword />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/explorerecipe" element={<Explorerecipe />} />
          <Route path="/viewrecipe/:id" element={<Viewrecipe />} />
          <Route path="/addrecipe" element={<Addrecipe />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
