import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header";
import Sidebar from "../Sidebar";
import Footer from "../Footer";
import { fetchAdminUser } from "../../services/dashboardService";
import "../../styles/AdminLayout.css";


function MainLayout() {
    const [AdminUsername, setAdminUsername] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);

    useEffect(() => {
        const getAdminData = async () => {
            const user = await fetchAdminUser();
            if (user) setAdminUsername(user);
        };
        getAdminData();
    }, []);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <>
            <div className="admin-layout">
                <Header onToggleSidebar={toggleSidebar} />

                <div className="admin-body">
                    <Sidebar
                        adminName={AdminUsername?.username}
                        isOpen={isSidebarOpen}
                    />

                    {isSidebarOpen && (
                        <button
                            type="button"
                            className="admin-sidebar-overlay"
                            aria-label="Tutup menu"
                            onClick={toggleSidebar}
                        />
                    )}

                    <main className="admin-content">
                        <Outlet context={{ AdminUsername }} />
                    </main>
                </div>

                <Footer />
            </div>

        </>
    );
}

export default MainLayout;