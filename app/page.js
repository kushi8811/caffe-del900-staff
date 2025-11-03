"use client";
import { useState, useEffect } from "react";
import DateSelector from "./_component/DateSelector";
import BookingList from "./_component/BookingList";
import NewBooking from "./_component/NewBooking";
import AddBooking from "./_component/AddBooking";
import Dashboard from "./_component/Dashboard";
import { isAuthenticated, login, logout } from "./utils/auth";
import { Playfair_Display } from "next/font/google";
import Image from "next/image";
import logo from "@/public/images/logo.jpg";
import Link from "next/link";

const eagle = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const BookingsPage = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [loggedIn, setLoggedIn] = useState(null);
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  useEffect(() => {
    setLoggedIn(isAuthenticated());
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(credentials.username, credentials.password)) {
      setLoggedIn(true);
    } else {
      alert("Invalid credentials!");
    }
    setCredentials({ username: "", password: "" });
  };

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-[#203354] flex flex-col items-center p-4 md:p-10">
      {/* Logo */}
      <Image src={logo} alt="logo" width={120} height={120} className="mb-4" />
      <h1
        className={`${eagle.className} text-3xl md:text-4xl text-white font-bold text-center mb-6`}
      >
        Caffe Del 900 - Staff Dashboard
      </h1>

      {/* Loading */}
      {loggedIn === null && (
        <div className="text-white text-lg mt-10">Checking authentication…</div>
      )}

      {/* Login Form */}
      {loggedIn === false && (
        <div className="w-full max-w-md bg-white rounded-md shadow-lg p-6 border-2 border-black">
          <h2 className="text-2xl font-bold mb-4 text-center text-black">
            Staff Login
          </h2>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Username"
              className="p-2 border-2 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={credentials.username}
              onChange={(e) =>
                setCredentials({ ...credentials, username: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              className="p-2  rounded-md border-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={credentials.password}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
            />
            <button
              type="submit"
              className="bg-blue-500 border-2 border-black text-white p-2 rounded-md hover:bg-blue-600 transition"
            >
              Login
            </button>
          </form>
        </div>
      )}

      {/* Dashboard */}
      {loggedIn === true && (
        <div className="w-full max-w-6xl flex flex-col gap-6">
          {/* Top Bar */}
          <div className="flex justify-between items-center w-full">
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
            >
              Logout
            </button>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Bookings Dashboard
            </h2>
            <Link
              href="/tables"
              className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
            >
              Tavoli
            </Link>
          </div>

          {/* Actions Section */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
            <AddBooking />
            <NewBooking />
            <DateSelector onDateChange={setSelectedDate} />
          </div>

          {/* Booking List */}
          {selectedDate && (
            <div className="mt-4">
              <BookingList selectedDate={selectedDate} />
            </div>
          )}

          {/* Stats Dashboard */}
          <div className="mt-6">
            <Dashboard />
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;
