"use client";

import { Bell, ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/components/ui/avatar";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthUser } from "@/hooks/useAuthUser";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const router = useRouter();
  const { user, loading, roles } = useAuthUser();

  const displayName =
    user && (user.first_name || user.last_name)
      ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim()
      : user?.email || "User";
  const displayEmail = user?.email || "—";
  const initials =
    displayName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "US";

  const primaryRole = roles[0] || "Admin";

  // Check if device is mobile (md breakpoint)
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleProfileInteraction = () => {
    if (isMobile) {
      setIsOpen(!isOpen);
    } else {
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      timeoutRef.current = setTimeout(() => {
        setIsOpen(false);
      }, 300); // Small delay to allow moving to dropdown
    }
  };

  const cancelClose = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleSignOut = () => {
    setSigningOut(true);
    setIsOpen(false);
    router.push("/logout");
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 sm:px-6 lg:px-8 max-h-[80px]">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl sm:text-2xl font-ubuntu font-[500] text-gray-900">
          E-Stock
        </div>

        {/* Right side - Notifications and User */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Notification Bell */}
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 border-primary border-[0.75px] rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer">
            <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
            <div className="absolute top-[-1px] -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-[10px] text-white font-medium">1</span>
            </div>
          </div>

          {/* User Profile */}
          <div
            ref={dropdownRef}
            className={`relative ${isOpen ? "z-50" : ""}`}
            onMouseEnter={!isMobile ? handleProfileInteraction : undefined}
            onMouseLeave={!isMobile ? handleMouseLeave : undefined}
          >
            <div
              className={`flex items-center gap-2 sm:gap-3 cursor-pointer rounded-t-lg transition-all duration-200 ${
                isOpen
                  ? "bg-white px-1 pb-2 -mb-2 rounded-b-none shadow-md"
                  : "px-1"
              }`}
              onClick={isMobile ? handleProfileInteraction : undefined}
            >
              <Avatar className="h-8 w-8 md:h-10 md:w-10 border-2 border-gray-200 flex-shrink-0">
                <AvatarImage src="/profileT.jpg" />
                <AvatarFallback className="bg-gray-100 text-lg font-semibold text-gray-600">{initials}</AvatarFallback>
              </Avatar>
              <div className="hidden sm:flex flex-col max-w-[140px] md:max-w-[200px] lg:max-w-none">
                <span className="text-sm font-medium text-gray-900 truncate">
                  {loading ? "Loading..." : displayName}
                </span>
                <span className="text-xs text-gray-500 truncate">
                  {loading ? "Fetching profile" : displayEmail}
                </span>
              </div>
              <div
                className={`hidden sm:flex w-4 h-4 border-primary border-[0.75px] rounded-full items-center justify-center transition-colors ${
                  isOpen ? "bg-gray-50" : "group-hover:bg-gray-50"
                }`}
              >
                <ChevronDown
                  className={`w-3 h-3 sm:w-4 sm:h-4 text-gray-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </div>
            </div>

            {/* Dropdown Menu */}
            <div
              onMouseEnter={!isMobile ? cancelClose : undefined}
              onMouseLeave={!isMobile ? handleMouseLeave : undefined}
              className={`absolute right-0 w-full min-w-[200px] bg-white rounded-b-lg shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden transition-all duration-200 ease-in-out transform ${
                isOpen
                  ? "opacity-100 translate-y-0 ring-1 ring-gray-200"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
              style={{
                boxShadow: isOpen
                  ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
                  : "none",
                marginTop: isOpen ? "0" : "0.5rem",
              }}
            >
              <div className="py-3 flex justify-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!signingOut) {
                      handleSignOut();
                    }
                  }}
                  disabled={signingOut}
                  className="w-1/2 flex items-center rounded-full justify-center px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-350 disabled:opacity-60"
                >
                  {signingOut ? "Signing out..." : "Sign Out"}
                </button>
              </div>
              <div className="px-4 pb-3 text-center text-xs text-gray-500">
                {primaryRole}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
