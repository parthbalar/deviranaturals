"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/app/components/CartContext";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { data: session, status } = useSession();
  const isLoading = status === "loading";
  const pathname = usePathname();

  // Detect if the user is currently on an admin page
  const isAdminPage = pathname?.startsWith("/admin");

  const { cartItems, isMounted } = useCart();
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const [isOpen, setIsOpen] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 border-b border-stone-200/60 transition-all duration-300 bg-stone-50"
        style={{ backgroundColor: "#FAF9F6" }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-20 lg:h-24 grid grid-cols-3 items-center">
          {/* LEFT COLUMN: Links (Desktop) or Hamburger (Mobile) */}
          <div className="flex items-center justify-start">
            <div className="hidden lg:flex items-center gap-10">
              <Link
                href="/shop"
                className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-500 hover:text-stone-900 transition-colors"
              >
                Shop
              </Link>
              <Link
                href="/combos"
                className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-500 hover:text-stone-900 transition-colors"
              >
                Combos
              </Link>
              <Link
                href="/about"
                className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-500 hover:text-stone-900 transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-500 hover:text-stone-900 transition-colors"
              >
                Contact
              </Link>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 -ml-2 text-stone-900 focus:outline-none flex flex-col justify-center gap-[5px] w-8 h-8 z-50 relative"
              aria-label="Toggle Menu"
            >
              <span
                className={`w-5 h-[1px] bg-stone-900 transition-all duration-300 ease-out ${isOpen ? "rotate-45 translate-y-[6px]" : ""}`}
              />
              <span
                className={`w-5 h-[1px] bg-stone-900 transition-all duration-300 ease-out ${isOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`w-5 h-[1px] bg-stone-900 transition-all duration-300 ease-out ${isOpen ? "-rotate-45 -translate-y-[6px]" : ""}`}
              />
            </button>
          </div>

          {/* CENTER COLUMN: Brand Title */}
          <div className="flex justify-center items-center z-50">
            <Link
              href="/"
              className="text-[15px] sm:text-lg lg:text-xl font-light tracking-[0.3em] sm:tracking-[0.4em] text-stone-900 uppercase text-center block whitespace-nowrap"
            >
              Devira Naturals
            </Link>
          </div>

          {/* RIGHT COLUMN: Desktop Actions (Hidden on Mobile) */}
          <div className="flex items-center justify-end">
            <div className="hidden lg:flex items-center gap-8">
              {!isLoading && (
                <>
                  {session ? (
                    <>
                      {/* Hide Admin link if they are already on the Admin page */}
                      {session.user?.role === "admin" && !isAdminPage && (
                        <Link
                          href="/admin/products"
                          className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-900 border-b border-stone-900 pb-0.5 hover:text-stone-500 hover:border-stone-500 transition-all"
                        >
                          Admin
                        </Link>
                      )}

                      {/* Hide Account/Profile if on Admin page */}
                      {!isAdminPage && (
                        <Link
                          href="/profile"
                          className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-500 hover:text-stone-900 transition-colors"
                        >
                          hello, {session.user?.name || 'User'}
                        </Link>
                      )}

                      <button
                        onClick={() => signOut()}
                        className="text-[10px] uppercase tracking-[0.25em] font-medium text-red-400 hover:text-stone-900 transition-colors"
                      >
                        Logout
                      </button>

                      {/* Hide Cart if on Admin page */}
                      {!isAdminPage && (
                        <Link
                          href="/cart"
                          className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-900 hover:text-stone-500 transition-colors flex items-center gap-2"
                        >
                          Cart{" "}
                          <span className="font-light">
                            ({isMounted ? cartCount : 0})
                          </span>
                        </Link>
                      )}
                    </>
                  ) : (
                    /* Hide Sign In / Sign Up if somehow viewing an admin route while unauthenticated */
                    !isAdminPage && (
                      <>
                        <Link
                          href="/signin"
                          className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-500 hover:text-stone-900 transition-colors"
                        >
                          Sign In
                        </Link>
                        <Link
                          href="/signup"
                          className="text-[10px] uppercase tracking-[0.25em] font-medium text-stone-900 border-b border-stone-900 pb-0.5 hover:text-stone-500 hover:border-stone-500 transition-all"
                        >
                          Create Account
                        </Link>
                      </>
                    )
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE FULLSCREEN OVERLAY MENU ================= */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 ease-[0.22,1,0.36,1] lg:hidden flex flex-col bg-stone-50 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ backgroundColor: "#FAF9F6" }}
      >
        <div className="flex flex-col px-6 sm:px-8 pt-28 gap-8 overflow-y-auto pb-24 h-full w-full">
          <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-stone-200 pb-4">
            Exploration
          </span>

          <div className="flex flex-col gap-5 sm:gap-6">
            <Link
              href="/shop"
              className="text-xl sm:text-2xl font-light tracking-widest text-stone-900 uppercase"
            >
              Shop
            </Link>
            <Link
              href="/combos"
              className="text-xl sm:text-2xl font-light tracking-widest text-stone-900 uppercase"
            >
              Combos
            </Link>
            <Link
              href="/about"
              className="text-xl sm:text-2xl font-light tracking-widest text-stone-900 uppercase"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="text-xl sm:text-2xl font-light tracking-widest text-stone-900 uppercase"
            >
              Contact
            </Link>

            {/* Hide Mobile Cart if on Admin Page */}
            {!isLoading && !isAdminPage && (
              <Link
                href="/cart"
                className="text-xl sm:text-2xl font-light tracking-widest text-stone-900 uppercase"
              >
                Cart ({isMounted ? cartCount : 0})
              </Link>
            )}
          </div>

          <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-stone-200 pb-4 mt-4 sm:mt-8">
            Account
          </span>

          <div className="flex flex-col gap-5 sm:gap-6">
            {!isLoading && (
              <>
                {session ? (
                  <>
                    {session.user?.role === "admin" && !isAdminPage && (
                      <Link
                        href="/admin/products"
                        className="text-sm font-medium tracking-widest text-stone-900 uppercase"
                      >
                        Admin Panel
                      </Link>
                    )}

                    {!isAdminPage && (
                      <Link
                        href="/profile"
                        className="text-sm font-light tracking-widest text-stone-900 uppercase"
                      >
                        Profile Settings
                      </Link>
                    )}

                    <button
                      onClick={() => signOut()}
                      className="text-left text-sm font-light tracking-widest text-red-500 uppercase"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  !isAdminPage && (
                    <>
                      <Link
                        href="/signin"
                        className="text-sm font-light tracking-widest text-stone-900 uppercase"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/signup"
                        className="text-sm font-light tracking-widest text-stone-900 uppercase"
                      >
                        Create Account
                      </Link>
                    </>
                  )
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
