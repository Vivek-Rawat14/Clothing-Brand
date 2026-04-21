"use client";

import { useState } from "react";
import Link from "next/link";

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [womenOpen, setWomenOpen] = useState(false);
  const [menOpen, setMenOpen] = useState(false);
  const [accOpen, setAccOpen] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <header>
      <div className="ticker">
        <div className="ticker-inner">
          <span><span className="ticker-dot">▲</span> AS SEEN ON SHARK TANK</span>
          <span><span className="ticker-dot">🛒</span> Extra 10% OFF | Use code SHARKTANK10 | Min. cart ₹500</span>
          <span><span className="ticker-dot">▲</span> AS SEEN ON SHARK TANK</span>
          <span><span className="ticker-dot">🛒</span> Extra 10% OFF | Use code SHARKTANK10 | Min. cart ₹500</span>
          <span><span className="ticker-dot">▲</span> AS SEEN ON SHARK TANK</span>
          <span><span className="ticker-dot">🛒</span> Extra 10% OFF | Use code SHARKTANK10 | Min. cart ₹500</span>
          <span><span className="ticker-dot">▲</span> AS SEEN ON SHARK TANK</span>
          <span><span className="ticker-dot">🛒</span> Extra 10% OFF | Use code SHARKTANK10 | Min. cart ₹500</span>
        </div>
      </div>

      <nav>
        <div className="nav-main">
          <div className="nav-left">
            <ul className="menu-list">
              <li className="menu-item">
                <button className="menu-link">
                  WOMEN
                  <svg viewBox="0 0 12 12" fill="none">
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="dropdown">
                  <div className="dd-label">Shop Women</div>
                  <Link href="/">New Arrivals</Link>
                  <Link href="/">Best Seller</Link>
                  <Link href="/">Hoodies</Link>
                  <Link href="/">Oversized-Tshirt</Link>
                  <Link href="/">Pants</Link>
                </div>
              </li>

              <li className="menu-item">
                <button className="menu-link">
                  MEN
                  <svg viewBox="0 0 12 12" fill="none">
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="dropdown">
                  <div className="dd-label">Shop Men</div>
                  <Link href="/">New Arrivals</Link>
                  <Link href="/">Best Seller</Link>
                  <Link href="/">Hoodies</Link>
                  <Link href="/">Oversized-Tshirt</Link>
                  <Link href="/">Pants</Link>
                </div>
              </li>

              <li className="menu-item">
                <button className="menu-link">
                  ACCESSORIES
                  <svg viewBox="0 0 12 12" fill="none">
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="dropdown">
                  <div className="dd-label">Accessories</div>
                  <Link href="/">Caps</Link>
                  <Link href="/">Bags</Link>
                </div>
              </li>
            </ul>
          </div>

          <div className="nav-center">
            <Link href="/" className="brand">
              BONKERS
              <br />
              CORNER
            </Link>
          </div>

          <div className="nav-right">
            <div className="search-wrap">
              <input type="text" placeholder="Search..." />
              <button className="search-btn">
                <svg viewBox="0 0 20 20" fill="none">
                  <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M13 13l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <a href="#" className="icon-btn" title="Account">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
                <path d="M4 20c0-3.866 3.582-7 8-7s8 3.134 8 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </a>

            <a href="#" className="icon-btn" title="Wishlist">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 21C12 21 4 14.5 4 9a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 12-8 12z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <a href="#" className="icon-btn" title="Store Locator">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.686 2 6 4.686 6 8c0 4.5 6 12 6 12s6-7.5 6-12c0-3.314-2.686-6-6-6z" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="12" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>

             <a href="#" className="icon-btn" title="Cart">
                 <svg viewBox="0 0 24 24" fill="none">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="cart-badge">{count}</span>
            </a>


            <button
              className={`hamburger ${mobileOpen ? "open" : ""}`}
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        <div className={`mobile-panel ${mobileOpen ? "open" : ""}`}>
          <div className="mob-search">
            <div className="mob-search-inner">
              <input type="text" placeholder="Search products..." />
              <button>
                <svg viewBox="0 0 20 20" fill="none">
                  <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M13 13l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          <ul className="mob-list">
            <li>
              <Link href="/" className="mob-link">HOME</Link>
            </li>

            <li>
              <button
                className={`mob-link ${womenOpen ? "open" : ""}`}
                onClick={() => setWomenOpen(!womenOpen)}
              >
                WOMEN
                <svg viewBox="0 0 12 12" fill="none">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className={`mob-sub ${womenOpen ? "open" : ""}`}>
                <Link href="/">New Arrivals</Link>
                <Link href="/">Tops & T-Shirts</Link>
                <Link href="/">Hoodies & Sweatshirts</Link>
                <Link href="/">Dresses</Link>
                <Link href="/">All Women</Link>
              </div>
            </li>

            <li>
              <button
                className={`mob-link ${menOpen ? "open" : ""}`}
                onClick={() => setMenOpen(!menOpen)}
              >
                MEN
                <svg viewBox="0 0 12 12" fill="none">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className={`mob-sub ${menOpen ? "open" : ""}`}>
                <Link href="/">New Arrivals</Link>
                <Link href="/">T-Shirts</Link>
                <Link href="/">Hoodies</Link>
                <Link href="/">Sweatshirts</Link>
                <Link href="/">All Men</Link>
              </div>
            </li>

            <li>
              <button
                className={`mob-link ${accOpen ? "open" : ""}`}
                onClick={() => setAccOpen(!accOpen)}
              >
                ACCESSORIES
                <svg viewBox="0 0 12 12" fill="none">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className={`mob-sub ${accOpen ? "open" : ""}`}>
                <Link href="/">Caps & Hats</Link>
                <Link href="/">Bags</Link>
                <Link href="/">Socks</Link>
              </div>
            </li>
          </ul>

          <div className="mob-icons">
            <a href="#" className="mob-icon-btn">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
                <path d="M4 20c0-3.866 3.582-7 8-7s8 3.134 8 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              Account
            </a>

            <a href="#" className="mob-icon-btn">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 21C12 21 4 14.5 4 9a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 12-8 12z" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              Wishlist
            </a>

            <a href="#" className="mob-icon-btn mob-cart-btn">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="3" y1="6" x2="21" y2="6" stroke="white" strokeWidth="1.6" />
                  <path d="M16 10a4 4 0 01-8 0" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                Cart ({count})
            </a>

          </div>
        </div>
      </nav>
    </header>
  );
}
