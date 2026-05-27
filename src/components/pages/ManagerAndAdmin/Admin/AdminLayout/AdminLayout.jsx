import React, { useEffect, useRef, useState } from "react";
// import Sidebar from "../../Shared/Sidebar";
// import Navbar from "../../Shared/Navbar";

import {
  LayoutDashboard,
  Plane,
  Hotel,
  Car,
  Map,
  Star,
  Users,
  Shield,
  Tag,
  Settings,
  LogOut,
  Menu,
  X,
  TestTubeDiagonal,
  Stars,
  Users2,
  UserLock,
  Tags,
  Settings2,
  Bell,
  User,
  ChevronDown,
  Package,
  LucideMoveDiagonal2,
  User2,
  Home,
  BookDashed,
} from "lucide-react";
import { NavLink, Outlet } from "react-router";
import SliderItem from "../../../Shared/SliderItem";
import useLogout from "../../../../utils/useLogout";
import { Toaster } from "react-hot-toast";

const AdminLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);


  const logout = useLogout();


  const fetchProfile = async () => {
    const token = localStorage.getItem("accessToken");
    try {
      const response = await fetch(
        "https://rent-server-pqis.onrender.com/api/v1/user/get-profile",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );
      const result = await response.json();
      if (result.success) {
        setProfileData(result.data);
        reset({
          fullName: result.data.fullName,
          phone: result.data.contactNo,
          location: result.data.address || "",
        });
      }
    } catch (error) {
      ''
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuItems = [
    {
      items: [
        { path: "/admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
      ],
    },
    {
      section: "Quick Action",
      items: [
        {
          path: "/admin-dashboard/property-approval",
          label: "Property Approval",
          icon: Home,
        },
        {
          path: "/admin-dashboard/all-type-property",
          label: "All Property",
          icon: Home,
        },
        {
          path: "/admin-dashboard/manage-users",
          label: "Manage Users",
          icon: User2,
        },
        {
          path: "/admin-dashboard/pending-manager",
          label: "Manager Approval",
          icon: User2,
        },
        {
          path: "/admin-dashboard/all-manager",
          label: "All Manager",
          icon: User2,
        },
        {
          path: "/admin-dashboard/all-booking",
          label: "All Booking",
          icon: BookDashed,
        },
      ],
    },
  ];
  const [porfileopen, setporfileopen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setporfileopen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);


  return (
    <div className="h-screen flex overflow-hidden">
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}
      <Toaster position="top-center" reverseOrder={false} />

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0f172a] text-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 flex flex-col ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="p-6 flex items-center justify-between flex-shrink-0">
          <h1 className="text-xl font-bold text-emerald-600">
            SohojRent <span className="text-amber-500"></span>
          </h1>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-gray-500"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto space-y-6">
          {menuItems.map((group, idx) => (
            <div key={idx}>
              <p className="text-[10px] font-bold  uppercase tracking-wider mb-2 px-4">
                {group.section}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    end={item.path === "/admin-dashboard"}
                    onClick={() => setIsOpen(false)}
                  >
                    {({ isActive }) => (
                      <SliderItem
                        icon={item.icon}
                        label={item.label}
                        badge={item.badge}
                        active={isActive}
                      />
                    )}
                  </NavLink>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 flex-shrink-0">
          <button onClick={logout} className="flex items-center gap-3 text-red-600 hover:bg-red-50 w-full px-4 py-2.5 rounded-lg transition-colors text-sm font-medium">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shrink-0 relative">
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 text-gray-600 lg:hidden hover:bg-gray-100 rounded-md"
          >
            <Menu size={24} />
          </button>

          <div
            className="flex items-center gap-4 md:justify-end w-full"
            ref={dropdownRef}
          >

            <div className="relative">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setporfileopen(!porfileopen);
                }}
                className="flex items-center gap-3 cursor-pointer group select-none"
              >
                <div className="relative w-10 h-10">
                  <img
                    src={profileData?.profileImage}
                    alt="Admin User"
                    className="w-full h-full rounded-full object-cover border-2 border-orange-50"
                  />
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900 leading-tight">
                    Admin User
                  </span>
                  <span className="text-xs text-gray-400">Super Admin</span>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform duration-200 ${porfileopen ? "rotate-180" : ""}`}
                />
              </div>

              {porfileopen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-orange-100 rounded-xl shadow-lg py-2 z-50">
                  <NavLink to='/admin-dashboard/profile'>
                    <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 transition-colors">
                      <User size={16} className="text-gray-500" />
                      My Profile
                    </button>
                  </NavLink>
                  <div className="h-px bg-gray-100 my-1 mx-2"></div>
                  <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-[#faf7f2] interFont" >
          <div>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
