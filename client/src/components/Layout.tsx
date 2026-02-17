import { Link, useLocation } from "wouter";
import { Cpu, LayoutDashboard, PlusCircle, Activity } from "lucide-react";
import { clsx } from "clsx";

export function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Cpu },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/create", label: "New Poll", icon: PlusCircle },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 flex items-center justify-center bg-primary/10 rounded border border-primary/50 group-hover:bg-primary/20 transition-all">
              <Activity className="w-5 h-5 text-primary animate-pulse" />
            </div>
            <span className="font-display font-bold text-xl tracking-wider text-white">
              MDE <span className="text-primary text-sm font-mono opacity-80">v1.0</span>
            </span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={clsx(
                    "flex items-center gap-2 px-4 py-2 rounded-sm font-mono text-sm uppercase tracking-wide transition-all duration-300 relative overflow-hidden group",
                    isActive
                      ? "text-primary bg-primary/10 border border-primary/30"
                      : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_10px_theme('colors.primary')]" />
                  )}
                </a>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/80 backdrop-blur py-8 mt-20">
      <div className="container mx-auto px-4 text-center">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Matoshri College of Engineering & Research Center
        </p>
        <p className="font-mono text-[10px] text-primary/50 mt-2">
          SYSTEM STATUS: ONLINE // SECURE CONNECTION ESTABLISHED
        </p>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col pt-16">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
        {children}
      </main>
      <Footer />
      
      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
