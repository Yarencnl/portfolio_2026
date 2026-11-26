import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import bgImage from "../assets/background.jpg";

function Layout() {
  return (
    <section className="home" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="overlay"></div>
      <div className="page-content">
        <Navbar />
        <Outlet />
      </div>
    </section>
  );
}

export default Layout;
