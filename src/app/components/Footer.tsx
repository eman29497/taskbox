import React from "react";
export default function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-300 text-slate-700 py-8 mt-37 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-600">
          &copy; {new Date().getFullYear()} <span className="text-indigo-600 font-semibold">TaskboxPro</span>. All rights reserved.
        </p>
        <div className="flex space-x-6 text-sm">
          <span className="hover:text-indigo-600 transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-indigo-600 transition-colors cursor-pointer">Terms of Service</span>
          <span className="hover:text-indigo-600 transition-colors cursor-pointer">Support</span>
        </div>
      </div>
    </footer>
  );
}