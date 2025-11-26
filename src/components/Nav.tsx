"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="h-9 w-[84px]">
              <Image
                className="block max-w-none"
                alt="Company Logo"
                src="/2bda5a0f-fa2d-4db5-affb-8514a214f217.svg"
                width={70}
                height={36}
                priority
                unoptimized
              />
            </Link>
            <div className="hidden md:flex ml-10 items-baseline space-x-4">
              <Link
                href="/services"
                className="text-gray-900 hover:text-gray-700 px-3 py-2 text-lg font-normal"
              >
                Services
              </Link>
              <Link
                href="/about"
                className="text-gray-900 hover:text-gray-700 px-3 py-2 text-lg font-normal"
              >
                About us
              </Link>
              <Link
                href="/get-involved"
                className="text-gray-900 hover:text-gray-700 px-3 py-2 text-lg font-normal"
              >
                Get Involved
              </Link>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <Link
              href="/donate"
              className="border border-gray-300 text-gray-900 hover:bg-gray-100 px-4 py-2 text-lg font-medium mr-4"
            >
              Donate
            </Link>
            <Link
              href="/volunteer"
              className="bg-[#003366] border border-[#003366] text-white hover:bg-[#002244] px-4 py-2 text-lg font-medium"
            >
              Volunteer
            </Link>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className={`${isOpen ? "block" : "hidden"} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link
            href="/services"
            className="text-gray-900 hover:text-gray-700 block px-3 py-2 text-base font-normal"
          >
            Services
          </Link>
          <Link
            href="/about"
            className="text-gray-900 hover:text-gray-700 block px-3 py-2 text-base font-normal"
          >
            About us
          </Link>
          <Link
            href="/get-involved"
            className="text-gray-900 hover:text-gray-700 block px-3 py-2 text-base font-normal"
          >
            Get Involved
          </Link>
        </div>
        <div className="pt-4 pb-3 border-t border-gray-200">
          <div className="flex flex-col items-center px-5 space-y-2">
            <Link
              href="/donate"
              className="w-full text-center border border-gray-300 text-gray-900 hover:bg-gray-100 px-4 py-2 text-base font-medium"
            >
              Donate
            </Link>
            <Link
              href="/volunteer"
              className="w-full text-center bg-[#003366] border border-[#003366] text-white hover:bg-[#002244] px-4 py-2 text-base font-medium"
            >
              Volunteer
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
