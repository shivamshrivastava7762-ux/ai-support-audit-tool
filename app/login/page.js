"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (loggedIn === "true") {
      router.push("/dashboard");
    }
  }, []);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (
        email.trim() === "admin@solutozeex.com" &&
        password.trim() === "123456"
      ) {
        localStorage.setItem("isLoggedIn", "true");
        router.push("/dashboard");
      } else {
        alert("Invalid Email or Password");
      }

      setLoading(false);
    }, 500);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">
            Soluto<span className="text-orange-500">zeex</span>
          </h1>
          <p className="text-slate-400 mt-2">
            Admin login to manage audit leads.
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-orange-500"
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-orange-500"
          />

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 p-4 rounded-xl font-bold"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>

        <div className="mt-6 text-sm text-slate-500 text-center">
          <p>Demo Admin Access</p>
          <p>Email: admin@solutozeex.com</p>
          <p>Password: 123456</p>
        </div>
      </div>
    </main>
  );
}