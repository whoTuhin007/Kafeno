// import { Link, useLocation } from "react-router-dom";
// import { useState } from "react";
// import { Menu, X, User as UserIcon, LogOut, LayoutDashboard } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { useAuth } from "@/hooks/useAuth";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// const navLinks = [
//   { to: "/", label: "Home" },
//   { to: "/menu", label: "Menu" },
//   { to: "/book", label: "Book a Table" },
//   { to: "/order", label: "Takeaway" },
// ];

// export function Navbar() {
//   const { user, isAdmin, signOut } = useAuth();
//   const [open, setOpen] = useState(false);
//   const location = useLocation();

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
//       <div className="container-cafe flex h-16 items-center justify-between">
//         <Link to="/" className="flex items-center gap-2 group">
//           <div className="h-9 w-9 rounded-full bg-gradient-sage flex items-center justify-center shadow-soft transition-base group-hover:scale-105">
//             <span className="font-serif text-primary-foreground text-lg">k</span>
//           </div>
//           <div className="leading-none">
//             <div className="font-serif text-lg tracking-tight">Kafeno</div>
//             <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Café & Bistro</div>
//           </div>
//         </Link>

//         <nav className="hidden md:flex items-center gap-1">
//           {navLinks.map((link) => {
//             const active = location.pathname === link.to;
//             return (
//               <Link
//                 key={link.to}
//                 to={link.to}
//                 className={`px-4 py-2 text-sm rounded-full transition-base ${
//                   active ? "bg-cream text-foreground" : "text-muted-foreground hover:text-foreground"
//                 }`}
//               >
//                 {link.label}
//               </Link>
//             );
//           })}
//         </nav>

//         <div className="hidden md:flex items-center gap-2">
//           {user ? (
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="cream" size="sm" className="gap-2">
//                   <UserIcon className="h-4 w-4" />
//                   Account
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="w-48 bg-popover">
//                 <DropdownMenuItem asChild>
//                   <Link to="/account">My Bookings & Orders</Link>
//                 </DropdownMenuItem>
//                 {isAdmin && (
//                   <DropdownMenuItem asChild>
//                     <Link to="/admin" className="gap-2">
//                       <LayoutDashboard className="h-4 w-4" /> Admin Panel
//                     </Link>
//                   </DropdownMenuItem>
//                 )}
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem onClick={signOut} className="gap-2">
//                   <LogOut className="h-4 w-4" /> Sign out
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           ) : (
//             <>
//               <Button variant="ghost" size="sm" asChild>
//                 <Link to="/auth">Sign in</Link>
//               </Button>
//               <Button variant="default" size="sm" asChild>
//                 <Link to="/book">Reserve</Link>
//               </Button>
//             </>
//           )}
//         </div>

//         <button
//           className="md:hidden p-2 rounded-md hover:bg-cream transition-base"
//           onClick={() => setOpen(!open)}
//           aria-label="Toggle menu"
//         >
//           {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//         </button>
//       </div>

//       {open && (
//         <div className="md:hidden border-t border-border/60 bg-background animate-fade-in">
//           <div className="container-cafe py-4 flex flex-col gap-1">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.to}
//                 to={link.to}
//                 onClick={() => setOpen(false)}
//                 className="px-3 py-3 rounded-md hover:bg-cream text-sm"
//               >
//                 {link.label}
//               </Link>
//             ))}
//             <div className="border-t border-border/60 my-2" />
//             {user ? (
//               <>
//                 <Link to="/account" onClick={() => setOpen(false)} className="px-3 py-3 rounded-md hover:bg-cream text-sm">
//                   My Bookings & Orders
//                 </Link>
//                 {isAdmin && (
//                   <Link to="/admin" onClick={() => setOpen(false)} className="px-3 py-3 rounded-md hover:bg-cream text-sm">
//                     Admin Panel
//                   </Link>
//                 )}
//                 <button onClick={() => { signOut(); setOpen(false); }} className="px-3 py-3 rounded-md hover:bg-cream text-sm text-left">
//                   Sign out
//                 </button>
//               </>
//             ) : (
//               <Link to="/auth" onClick={() => setOpen(false)} className="px-3 py-3 rounded-md hover:bg-cream text-sm">
//                 Sign in
//               </Link>
//             )}
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, User as UserIcon, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/book", label: "Book a Table" },
  { to: "/order", label: "Takeaway" },
];

// Anchor sections for the home page — shown inline on large screens
const homeSections = [
  { href: "#about",    label: "About Us" },
  { href: "#menu",     label: "Our Menu" },
  { href: "#specials", label: "Specials" },
  { href: "#gallery",  label: "Gallery" },
  { href: "#contact",  label: "Find Us" },
];

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar() {
  const { user, isAdmin, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
      {/* ── Main nav row ── */}
      <div className="container-cafe flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="h-14 w-14 rounded-full bg-gradient-sage flex items-center justify-center shadow-soft transition-base group-hover:scale-105">
            <img src="/logo.jpg" alt="Kafeno Logo" className="rounded-full" />
          </div>
          <div className="leading-none">
            <div className="font-serif text-lg tracking-tight">Kafeno</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Café & Bistro
            </div>
          </div>
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="md:hidden sm:hidden  lg:flex items-center gap-0.5 flex-1 justify-center">
          {isHome ? (
            // Home page: show section anchor links directly, all visible
            <>
              {homeSections.map((s) => (
                <button
                  key={s.href}
                  onClick={() => scrollToSection(s.href)}
                  className="px-4 py-2 text-sm rounded-full text-muted-foreground hover:text-foreground hover:bg-cream transition-base whitespace-nowrap"
                >
                  {s.label}
                </button>
              ))}
              {/* Thin divider then page links */}
              <span className="mx-2 h-4 w-px bg-border/60 inline-block" />
              {navLinks.filter((l) => l.to !== "/").map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-2 text-sm rounded-full text-muted-foreground hover:text-foreground hover:bg-cream transition-base whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </>
          ) : (
            // Other pages: show standard page links
            navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 text-sm rounded-full transition-base whitespace-nowrap ${
                    active
                      ? "bg-cream text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-cream"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })
          )}
        </nav>

        {/* ── md nav (medium screens — condensed page links only) ── */}
        <nav className="hidden md:flex lg:hidden  items-center gap-1">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 text-sm rounded-full transition-base whitespace-nowrap ${
                  active
                    ? "bg-cream text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-cream"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop auth buttons */}
        <div className="sm:hidden md:flex lg:flex items-center gap-2 shrink-0">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="cream" size="sm" className="gap-2">
                  <UserIcon className="h-4 w-4" />
                  Account
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-popover">
                <DropdownMenuItem asChild>
                  <Link to="/account">My Bookings & Orders</Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link to="/admin" className="gap-2">
                      <LayoutDashboard className="h-4 w-4" /> Admin Panel
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut} className="gap-2">
                  <LogOut className="h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/auth">Sign in</Link>
              </Button>
              <Button variant="default" size="sm" asChild>
                <Link to="/book">Reserve</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-cream transition-base"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      {open && (
        <div className="md:hidden border-t border-border/60 bg-background animate-fade-in">
          <div className="container-cafe py-4 flex flex-col gap-1">
            {/* Page links */}
            <p className="px-3 pt-1 pb-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
              Pages
            </p>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`px-3 py-3 rounded-md text-sm transition-base ${
                  location.pathname === link.to
                    ? "bg-cream font-medium"
                    : "hover:bg-cream"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Section anchors — only on home */}
            {isHome && (
              <>
                <div className="border-t border-border/60 my-2" />
                <p className="px-3 pb-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
                  On this page
                </p>
                {homeSections.map((s) => (
                  <button
                    key={s.href}
                    onClick={() => {
                      scrollToSection(s.href);
                      setOpen(false);
                    }}
                    className="px-3 py-2.5 rounded-md hover:bg-cream text-sm text-left text-muted-foreground hover:text-foreground transition-base"
                  >
                    {s.label}
                  </button>
                ))}
              </>
            )}

            {/* Auth */}
            <div className="border-t border-border/60 my-2" />
            {user ? (
              <>
                <Link
                  to="/account"
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-md hover:bg-cream text-sm"
                >
                  My Bookings & Orders
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="px-3 py-3 rounded-md hover:bg-cream text-sm"
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={() => {
                    signOut();
                    setOpen(false);
                  }}
                  className="px-3 py-3 rounded-md hover:bg-cream text-sm text-left"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md hover:bg-cream text-sm"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}