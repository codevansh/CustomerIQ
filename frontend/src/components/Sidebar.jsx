import {
  LayoutDashboard,
  Users,
  ChartColumn,
  UserSearch,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react"

const menuItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Customer Segments", icon: Users },
  { name: "Revenue Analytics", icon: ChartColumn },
  { name: "Customer Explorer", icon: UserSearch },
  { name: "Recommendations", icon: Lightbulb },
]

function Sidebar({
  activePage,
  setActivePage,
  isOpen,
  setIsOpen,
  mobileOpen,
  setMobileOpen,
}) {
  const handleNavigation = (page) => {
    setActivePage(page)
    setMobileOpen(false)
  }

  return (
    <div>
      {mobileOpen && (
        <button
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          aria-label="Close navigation overlay"
        />
      )}

      <aside className={`fixed left-0 top-0 z-50 flex h-screen w-65 flex-col border-r border-slate-200 bg-white px-4 py-7 transition-all duration-300 ${isOpen ? "md:w-65" : "md:w-19"} ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>

        <div className={`mb-11 flex items-center ${isOpen ? "justify-between" : "justify-center"}`}>

          <div className="flex items-center gap-3 overflow-hidden">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-coral text-xl font-bold text-white"> C </div>

            <h2 className={`whitespace-nowrap text-[21px] font-bold text-slate-800 transition-opacity ${isOpen ? "opacity-100" : "md:hidden"}`}>
              CustomerIQ
            </h2>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="hidden rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 md:block"
            title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
            aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}>
            {isOpen ? (<PanelLeftClose size={19} />) : (<PanelLeftOpen size={19} />)}
          </button>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
            aria-label="Close navigation menu">
            <X size={21} />
          </button>
        </div>

        <p className={`mb-3.5 pl-3 text-[11px] font-bold tracking-[1.2px] text-slate-400 ${isOpen ? "" : "md:hidden"}`}>
          Main Menu
        </p>

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.name

            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.name)}
                title={!isOpen ? item.name : ""}
                className={`flex w-full items-center gap-3.5 rounded-[10px] px-3.5 py-3.5 text-left text-sm transition-all duration-200 ${isActive
                  ? "bg-[#FFF0EB] font-semibold text-[#E96F57]"
                  : "bg-transparent font-medium text-slate-500 hover:bg-[#FFF1ED] hover:text-coral"
                  } ${!isOpen ? "md:justify-center md:px-0" : ""}`}>
                <Icon size={19} strokeWidth={1.8} className="shrink-0" />
                <span className={`${isOpen ? "" : "md:hidden"}`}>
                  {item.name}
                </span>
              </button>
            )
          })}
        </nav>

        <div
          className={`mt-auto border-t border-slate-200 px-2.5 pb-1 pt-4 ${isOpen ? "" : "md:hidden"}`}>

          <p className="mb-1 text-[13px] font-semibold text-slate-700">
            Customer Intelligence
          </p>

          <span className="text-[11px] text-slate-400">
            Segmentation Platform
          </span>
        </div>
      </aside>
    </div>
  )
}

export default Sidebar
