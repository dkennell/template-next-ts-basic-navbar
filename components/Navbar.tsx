"use client";

import { useState } from "react";

export default function Navbar() {
	const [open, setOpen] = useState(false)
  return (
    <div className="flex h-15 bg-gray-300">
      <img
				src="/hamburger-menu-closed.svg"
				className={`${open ? 'hidden' : ''} h-15`}
				onClick={() => setOpen(true)}
			/>
      <img
				src="/hamburger-menu-open.svg"
				className={`${!open ? 'hidden' : ''} h-15`}
				onClick={() => setOpen(false)}
			/>
    </div>
  );
}
