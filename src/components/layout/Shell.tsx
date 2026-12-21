"use client";
import { useTheme } from "@/context/ThemeContext";
import { useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
export default function Shell() {
  const { theme, mode, setTheme } = useTheme();
  const [open, show] = useState(false);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") show(false);
      }}
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Link className="brand" href="/">
        <i aria-hidden="true" />
        RafayShhh
      </Link>
      <button
        className="menu"
        aria-label="Navigation"
        aria-expanded={open}
        onClick={() => show(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "opened" : ""}>
        {["Work", "Blog", "About", "Contact"].map((x) => (
          <a key={x} href={"/" + x.toLowerCase()}>
            {x}
            {x === "Contact" ? <ArrowUpRight size={17} style={{display:"inline"}}/> : null}
          </a>
        ))}
      </nav>
      <label className="scheme">
        {theme === "dark" ? <Moon /> : <Sun />}
        <select
          aria-label="Color scheme"
          value={mode}
          onChange={(e) => setTheme(e.target.value as typeof mode)}
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
    </header>
  );
}

import Link from 'next/link'
import {ArrowUpRight} from "lucide-react"
