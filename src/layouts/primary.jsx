import { Outlet } from "react-router";
import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/sidebar/Sidebar";

function PrimaryLayout() {
  return (
    <div
      title="primary-layout"
      className="max-w-screen overflow-hidden box-border dark:bg-[#131416]"
    >
      <Navbar />
      <div className="flex">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  );
}

export default PrimaryLayout;
