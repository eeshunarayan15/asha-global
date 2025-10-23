"use client";
import { Phone, Mail, MapPin, Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface SubMenuItem {
  href: string;
  label: string;
}

interface NavLink {
  href: string;
  label: string;
  submenu?: SubMenuItem[];
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navLinks: NavLink[] = [
    { href: "/", label: "HOME" },
    {
      href: "/about",
      label: "ABOUT US",
      submenu: [
        { href: "/about/introduction", label: "INTRODUCTION" },
        { href: "/about/nepal", label: "ABOUT NEPAL" },
        { href: "/about/chairman-message", label: "MESSAGE FROM CHAIRMAN" },
        { href: "/about/management-message", label: "MESSAGE FROM MANAGEMENT" },
        { href: "/about/organization-chart", label: "ORGANIZATION CHART" },
        { href: "/about/our-staff", label: "OUR STAFF" },
      ],
    },
    {
      href: "/company-spirit",
      label: "COMPANY SPIRIT",
      submenu: [
        { href: "/company-spirit/team-spirit", label: "TEAM SPIRIT" },
        {
          href: "/company-spirit/compliance-ethics",
          label: "COMPLIANCE AND ETHICS",
        },
        {
          href: "/company-spirit/grievance-handling",
          label: "COMPLAIN/GRIEVANCE HANDLING",
        },
      ],
    },
    {
      href: "/recruitment",
      label: "RECRUITMENT POLICY",
      submenu: [
        { href: "/recruitment/fair-sourcing", label: "FAIR SOURCING" },
        {
          href: "/recruitment/responsible-placement",
          label: "RESPONSIBLE PLACEMENT",
        },
        {
          href: "/recruitment/ethical-recruitment",
          label: "ETHICAL RECRUITMENT",
        },
      ],
    },
    { href: "/documents", label: "DOCUMENTS" },
    {
      href: "/gallery",
      label: "GALLERY",
      submenu: [
        { href: "/gallery/achievements", label: "ACHIEVEMENTS" },
        { href: "/gallery/interview", label: "INTERVIEW" },
      ],
    },
    { href: "/contact", label: "CONTACT US" },
  ];

  return (
    <header className="w-full">
      {/* Top Bar - Hidden on mobile */}
      <div className="bg-[#4A9FD8] text-white py-2 px-4 hidden lg:block">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-between items-center text-xs gap-4">
            <div className="flex items-center gap-2">
              <span className="font-medium">Govt. Lic. No:</span>
              <span>243/058/059</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>Kantimarga, Maharajgunj, Kathmandu, Nepal</span>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <a
                  href="mailto:ashagroup.org@gmail.com"
                  className="hover:underline"
                >
                  ashagroup.org@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <a
                  href="mailto:hr.asha@ashaintl.com"
                  className="hover:underline"
                >
                  hr.asha@ashaintl.com
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <a href="tel:+9771-4541361" className="hover:underline">
                  +977-1-4541361
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <a href="tel:+9771-4539911" className="hover:underline">
                  +977-1-4539911
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href="https://wa.me/9779841372155"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:underline"
              >
                <span>📱</span>
                <span>+977-9841372155</span>
              </a>
              <a
                href="https://wa.me/919717174133"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:underline"
              >
                <span>📱</span>
                <span>+91-9717174133</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <img
                src="/images/logo.png"
                alt="Asha International"
                className="h-14 md:h-16 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex space-x-6 text-gray-700 font-medium text-sm">
              {navLinks.map((link: NavLink) => (
                <li
                  key={link.href}
                  className="relative group"
                  onMouseEnter={() =>
                    link.submenu && setActiveDropdown(link.label)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="hover:text-[#4A9FD8] transition-colors duration-200 relative flex items-center gap-1 py-2"
                  >
                    {link.label}
                    {link.submenu && <ChevronDown size={16} />}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4A9FD8] transition-all duration-200 group-hover:w-full"></span>
                  </Link>

                  {/* Desktop Dropdown */}
                  {link.submenu && (
                    <div
                      className={`absolute top-full left-0 mt-0 bg-white shadow-lg min-w-[250px] transition-all duration-200 ${
                        activeDropdown === link.label
                          ? "opacity-100 visible"
                          : "opacity-0 invisible"
                      }`}
                    >
                      <ul className="py-2">
                        {link.submenu.map((item: SubMenuItem) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block px-6 py-3 hover:bg-gray-100 hover:text-[#4A9FD8] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-gray-700 hover:text-[#4A9FD8] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              mobileMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <ul className="py-4 space-y-1">
              {navLinks.map((link: NavLink) => (
                <li key={link.href}>
                  {link.submenu ? (
                    <div>
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === link.label ? null : link.label
                          )
                        }
                        className="w-full text-left py-3 px-4 text-gray-700 hover:bg-gray-100 transition-colors font-medium flex items-center justify-between"
                      >
                        {link.label}
                        <ChevronDown
                          size={20}
                          className={`transition-transform ${
                            activeDropdown === link.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          activeDropdown === link.label ? "max-h-96" : "max-h-0"
                        }`}
                      >
                        <ul className="bg-gray-50">
                          {link.submenu.map((item: SubMenuItem) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-2 px-8 text-gray-600 hover:bg-[#4A9FD8] hover:text-white transition-colors text-sm"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-3 px-4 text-gray-700 hover:bg-[#4A9FD8] hover:text-white transition-colors font-medium"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile Contact Info */}
            <div className="border-t pt-4 pb-4 px-4 space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-[#4A9FD8]" />
                <a href="tel:+9771-4541361" className="hover:text-[#4A9FD8]">
                  +977-1-4541361
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-[#4A9FD8]" />
                <a
                  href="mailto:ashagroup.org@gmail.com"
                  className="hover:text-[#4A9FD8]"
                >
                  ashagroup.org@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-[#4A9FD8]" />
                <span>Kathmandu, Nepal</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
