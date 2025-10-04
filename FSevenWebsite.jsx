import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function FSevenWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white font-sans">
      <header className="max-w-6xl mx-auto px-6 py-12">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-500 text-black rounded-2xl flex items-center justify-center font-bold text-lg shadow-md">F7</div>
            <div>
              <div className="text-lg font-semibold">F‑Seven Enterprises</div>
              <div className="text-sm text-gray-300">Building Wealth, Credit, and Confidence</div>
            </div>
          </div>
          <div className="hidden md:flex gap-6 items-center text-sm">
            <a href="#services" className="hover:text-gray-300">Services</a>
            <a href="#about" className="hover:text-gray-300">About</a>
            <a href="#apply" className="bg-yellow-500 text-black px-4 py-2 rounded-xl shadow hover:opacity-95">Apply for Funding</a>
          </div>
        </nav>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Credit Funding & Consulting Built for Growth</h1>
            <p className="mt-4 text-gray-300 max-w-xl">
              F‑Seven Enterprises helps small businesses and real estate professionals build credit profiles, secure funding, and scale operations. We combine proven credit strategies with lender-ready documentation to unlock capital.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#apply" className="inline-block bg-yellow-500 text-black px-5 py-3 rounded-2xl font-medium shadow">Get Funding</a>
              <a href="#contact" className="inline-block border border-gray-700 px-5 py-3 rounded-2xl">Contact Us</a>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div className="bg-gray-800 p-4 rounded-xl shadow-sm">
                <div className="text-gray-400">Avg Client Increase</div>
                <div className="text-xl font-semibold text-yellow-500">+34% Capital</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl shadow-sm">
                <div className="text-gray-400">Avg Funding Time</div>
                <div className="text-xl font-semibold text-yellow-500">90 Days</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl shadow-sm">
                <div className="text-gray-400">Satisfaction</div>
                <div className="text-xl font-semibold text-yellow-500">Trusted</div>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-2xl shadow-lg p-8">
            <h3 className="text-lg font-semibold">Funding Readiness Checklist</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-300">
              <li>• EIN & Delaware Filing</li>
              <li>• Business Bank Account</li>
              <li>• 3+ Trade Lines Reporting</li>
              <li>• Funding Package (Docs & Financials)</li>
            </ul>
            <div className="mt-6">
              <h4 className="text-sm text-gray-400">Quick Contact</h4>
              <div className="mt-3 flex flex-col gap-3">
                <a className="flex items-center gap-3 text-sm" href="mailto:info@f-seven.org"><Mail size={16}/> info@f-seven.org</a>
                <a className="flex items-center gap-3 text-sm" href="tel:+13023165342"><Phone size={16}/> +1 (302) 316-5342</a>
                <div className="flex items-center gap-3 text-sm"><MapPin size={16}/> Registered: Delaware</div>
              </div>
            </div>
          </div>
        </motion.div>
      </header>
    </div>
  );
}
