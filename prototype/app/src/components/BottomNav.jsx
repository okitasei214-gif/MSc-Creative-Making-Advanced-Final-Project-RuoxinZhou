import { NavLink, useLocation } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"

// Bottom navigation
function BottomNav() {
  const { language } = useLanguage()
  const t = messages[language]
  const location = useLocation()

  // Hidden on full-screen pages
  const hiddenPaths = [
    "/date",
    "/character/create",
    "/character/edit",
    "/profile",
    "/scene/edit",
    "/guidelines",
    "/memory",
    "/review",
    "/settings/",
  ]
  const isHidden = hiddenPaths.some((path) => location.pathname.startsWith(path))
  if (isHidden) return null

  const navItems = [
    { path: "/", label: t.nav.home },
    { path: "/discover", label: t.nav.discover },
    { path: "/records", label: t.nav.records },
    { path: "/scenes", label: t.nav.scenes },
    { path: "/settings", label: t.nav.settings },
  ]

  return (
    <nav className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-md -translate-x-1/2 justify-around border-t border-pink-100 bg-white/80 px-2 py-3 backdrop-blur-lg">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/"}
          className={({ isActive }) =>
            `flex items-center px-2 py-1 text-xs ${
              isActive ? "text-pink-600" : "text-gray-500"
            }`
          }
        >
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav
