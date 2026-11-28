
import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaGlobe } from "react-icons/fa";

import logo from "./assets/image-5.png";

export default function App() {
  const [open, setOpen] = useState(false);

  const links = [
    ["ГЛАВНАЯ", "/"],
    ["ПРОДУКЦИЯ", "/products"],
    ["ИНФОРМАЦИЯ", "/about"],
    ["СЕРВИС", "/service"],
    ["КОНТАКТЫ", "/contacts"],
  ];

  return (
    <>
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 w-full bg-white">

        {/* LOGO AND BUTTONS */}
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3">

          <NavLink to="/" onClick={() => setOpen(false)}>
            <img
              src={logo}
              alt="TRUE Fitness"
              className="h-11 w-auto object-contain"
            />
          </NavLink>

          <div className="hidden items-center gap-5 md:flex">
            <button className="flex items-center gap-2 text-xs font-bold text-gray-600">
              <FaGlobe className="text-sky-500" />
              RU
            </button>

            <button className="bg-sky-500 px-6 py-3 text-xs font-bold text-white transition hover:bg-sky-600">
              СВЯЗАТЬСЯ С НАМИ
            </button>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="text-2xl text-gray-700 md:hidden"
            aria-label="Открыть меню"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden justify-center border-y border-gray-200 md:flex">
          {links.map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `border-b-2 px-7 py-3 text-[11px] font-bold tracking-wide transition ${
                  isActive
                    ? "border-sky-500 text-sky-500"
                    : "border-transparent text-gray-700 hover:text-sky-500"
                }`
              }
            >
              {name}
            </NavLink>
          ))}
        </nav>

        {/* MOBILE NAVIGATION */}
        {open && (
          <nav className="border-t border-gray-200 bg-white shadow-lg md:hidden">
            {links.map(([name, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block border-b border-gray-100 px-6 py-4 text-sm font-bold transition ${
                    isActive
                      ? "text-sky-500"
                      : "text-gray-700 hover:text-sky-500"
                  }`
                }
              >
                {name}
              </NavLink>
            ))}

            <div className="p-5">
              <button className="w-full bg-sky-500 py-3 text-sm font-bold text-white">
                СВЯЗАТЬСЯ С НАМИ
              </button>
            </div>
          </nav>
        )}

      </header>

      {/* PAGE CONTENT */}
      <Outlet />
    </>
  );
}
