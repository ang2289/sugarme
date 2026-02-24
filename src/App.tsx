import React, { useState } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Location from "./pages/Location";

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "px-3 py-2 rounded-lg text-sm font-medium transition",
          isActive ? "bg-orange-600 text-white" : "text-gray-700 hover:bg-orange-50 hover:text-orange-700",
        ].join(" ")
      }
    >
      {label}
    </NavLink>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="text-lg font-bold text-gray-900">舒菓蜜 SUGAR ME</div>
            <div className="mt-2 text-sm text-gray-600">舒菓蜜甜點工作坊</div>
            <p className="mt-3 text-sm text-gray-600">
              營業時間以公告／私訊為準，來店前請先 LINE 或 IG 詢問確認。
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">聯絡方式</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              <li>電話：02-24551272</li>
              <li>Email：sugarme.shuguomi@gmail.com</li>
              <li>LINE：@937plvkq</li>
              <li>IG：SUGARME_DESSERT</li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">門市地址</div>
            <p className="mt-3 text-sm text-gray-700">基隆市七堵區南興路4號1樓</p>
            <a
              className="mt-3 inline-flex text-sm font-medium text-orange-700 hover:underline"
              href="https://www.google.com/maps/search/?api=1&query=%E5%9F%BA%E9%9A%86%E5%B8%82%E4%B8%83%E5%A0%B5%E5%8D%80%E5%8D%97%E8%88%88%E8%B7%AF4%E8%99%9F"
              target="_blank"
              rel="noreferrer"
            >
              開啟 Google 地圖
            </a>
          </div>
        </div>
        <div className="mt-10 text-xs text-gray-500">
          © {new Date().getFullYear()} 舒菓蜜 SUGAR ME. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

const LINE_LINK = "https://line.me/R/ti/p/%40937plvkq";

export default function App() {
  const [logoError, setLogoError] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link to="/" className="flex items-center gap-3">
              {logoError ? (
                <div className="h-10 w-10 rounded-[12px] bg-orange-600 text-white grid place-items-center font-bold shrink-0">
                  糖
                </div>
              ) : (
                <img
                  src="/logo.png"
                  alt=""
                  className="h-10 w-10 rounded-[12px] object-cover shrink-0"
                  onError={() => setLogoError(true)}
                />
              )}
              <div className="leading-tight">
                <div className="text-sm font-bold text-gray-900">舒菓蜜 SUGAR ME</div>
                <div className="text-xs text-gray-600">舒菓蜜甜點工作坊</div>
              </div>
            </Link>

            <nav className="flex items-center gap-1">
              <NavItem to="/" label="首頁" />
              <NavItem to="/menu" label="甜點／菜單" />
              <NavItem to="/location" label="門市資訊" />
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/location" element={<Location />} />
          </Routes>
        </main>

        <a
          href={LINE_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label="LINE 詢問"
          className="fixed bottom-4 right-4 z-50 rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-700"
        >
          LINE 詢問
        </a>

        <Footer />
      </div>
    </BrowserRouter>
  );
}