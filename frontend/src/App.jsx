
import { useState } from "react"
import { Menu } from "lucide-react"

import Sidebar from "./components/Sidebar"
import Header from "./components/Header"

import Overview from "./pages/Overview"
import Segments from "./pages/Segments"
import Revenue from "./pages/Revenue"
import CustomerExplorer from "./pages/Customer"
import Recommendations from "./pages/Recommendations"

function App() {
    const [activePage, setActivePage] = useState("Overview")
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
    const [selectedCustomerId, setSelectedCustomerId] = useState("")

    const handleCustomerSearch = (customerId) => {
        setSelectedCustomerId(customerId)
        setActivePage("Customer Explorer")
    }

    return (
        <div>
            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
                mobileOpen={isMobileSidebarOpen}
                setMobileOpen={setIsMobileSidebarOpen} />

            <button
                onClick={() => setIsMobileSidebarOpen(true)}
                className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm md:hidden"
                aria-label="Open navigation menu">
                <Menu size={21} />
            </button>

            <main
                className={`min-h-screen bg-slate-50 pt-14 transition-all duration-300 md:pt-0 ${isSidebarOpen ? "md:ml-65" : "md:ml-19"}`}>
                <Header
                    activePage={activePage}
                    onCustomerSearch={handleCustomerSearch} />

                {activePage === "Overview" && <Overview />}
                {activePage === "Customer Segments" && <Segments />}
                {activePage === "Revenue Analytics" && <Revenue />}
                {activePage === "Customer Explorer" && (
                    <CustomerExplorer initialCustomerId={selectedCustomerId} />
                )}
                {activePage === "Recommendations" && <Recommendations />}
            </main>
        </div>
    )
}

export default App
