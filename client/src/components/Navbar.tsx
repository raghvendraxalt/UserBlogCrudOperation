"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppBar, Toolbar, Button } from "@mui/material";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check token on client
  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    }
  }, []);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    window.location.href = "/login"; // redirect
  };

  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 2 }}>
        <Link href="/"><Button variant="contained">Home</Button></Link>
        <Link href="/blogs"><Button color="inherit">Blogs</Button></Link>
        <Link href="/blogs/create"><Button color="inherit">Create</Button></Link>

        {/* If NOT logged in → Show Login + Register */}
        {!isLoggedIn && (
          <>
            <Link href="/login">
              <Button color="inherit">Login</Button>
            </Link>
            <Link href="/register">
              <Button color="inherit">Register</Button>
            </Link>
          </>
        )}

        {/* If logged in → Show Logout */}
        {isLoggedIn && (
          <Button color="error" variant="contained" onClick={handleLogout}>
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}

