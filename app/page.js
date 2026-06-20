"use client";

import { useState } from "react";

export default function Home() {
  const [businessName, setBusinessName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!businessName || !websiteUrl || !email) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessName,
          websiteUrl,
          email,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Audit Submitted Successfully!");
        setBusinessName("");
        setWebsiteUrl("");
        setEmail("");
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold">
          Soluto<span className="text-orange-500">zeex</span>
        </h1>

        <button className="border border-orange-500 px-5 py-2 rounded-lg text-orange-400">
          Book Free Audit
        </button>
      </nav>

      <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-orange-400 font-semibold mb-4">
            AI-Powered Customer Support Audit
          </p>

          <h2 className="text-5xl font-bold leading-tight mb-6">
            Find Support Gaps Before They Cost You Customers
          </h2>

          <p className="text-gray-300 text-lg mb-8">
            Get a free AI audit for your ecommerce support system. We analyze
            response delays, missed queries, review risks, and customer
            experience issues.
          </p>

          <div className="flex gap-4">
            <button className="bg-orange-500 px-6 py-3 rounded-xl font-semibold">
              Get Free Audit
            </button>

            <button className="border border-slate-600 px-6 py-3 rounded-xl">
              View Services
            </button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
          <h3 className="text-2xl font-bold mb-5">Free Support Audit</h3>

          <div className="space-y-4">
            <input
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700"
              placeholder="Business Name"
            />

            <input
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700"
              placeholder="Website URL"
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700"
              placeholder="Your Email"
            />

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-orange-500 p-4 rounded-xl font-bold disabled:opacity-60"
            >
              {loading ? "Generating..." : "Generate Audit Report"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}