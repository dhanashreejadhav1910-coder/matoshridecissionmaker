import { Link, useLocation } from "wouter";
import { Cpu, LayoutDashboard, PlusCircle, Activity } from "lucide-react";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";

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
            <div className="relative w-10 h-10 flex items-center justify-center bg-primary/10 rounded border border-primary/50 group-hover:bg-primary/20 transition-all duration-500 shadow-[0_0_15px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]">
              <Activity className="w-6 h-6 text-primary animate-pulse" />
              <div className="absolute inset-0 bg-primary/5 scan-line rounded" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter text-white">
              MDE <span className="text-primary text-xs font-mono opacity-80 align-top">V1</span>
            </span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={clsx(
                    "flex items-center gap-2 px-5 py-2 rounded-md font-mono text-sm uppercase tracking-widest transition-all duration-500 relative overflow-hidden group",
                    isActive
                      ? "text-primary bg-primary/10 border border-primary/20"
                      : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className={clsx("w-4 h-4 transition-transform duration-500 group-hover:scale-125", isActive && "text-primary")} />
                  {item.label}
                  {isActive && (
                    <motion.span 
                      layoutId="nav-glow"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_15px_theme('colors.primary')]" 
                    />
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
    <footer className="border-t border-white/10 bg-background/80 backdrop-blur py-12 mt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-animate opacity-5" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="inline-block p-4 rounded-full bg-white/5 border border-white/10 mb-6">
          <Cpu className="w-8 h-8 text-primary/40" />
        </div>
        <p className="font-mono text-sm text-muted-foreground uppercase tracking-[0.4em] mb-3">
          Matoshri College of Engineering & Research Center
        </p>
        <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-primary/30">
          <span>COORDINATES: 19.9975° N, 73.7898° E</span>
          <span className="w-1 h-1 bg-primary/30 rounded-full" />
          <span>ENCRYPTION: AES-256</span>
          <span className="w-1 h-1 bg-primary/30 rounded-full" />
          <span>UPTIME: 99.99%</span>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex flex-col pt-16 relative overflow-hidden bg-[#050508]">
      {/* Premium Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-grid-animate opacity-20" />
        
        {/* Moving Gradients */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.1, 0.05],
            x: [0, -50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary/15 rounded-full blur-[150px]" 
        />

        {/* Floating Geometric Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0.05, 0.15, 0.05],
                y: [0, -150, 0],
                rotate: [0, 360],
                x: [0, (i % 2 === 0 ? 80 : -80), 0]
              }}
              transition={{ 
                duration: 15 + i * 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute text-primary/10 select-none pointer-events-none font-mono font-bold"
              style={{
                left: `${12 * i}%`,
                top: `${15 * (i % 5)}%`,
                fontSize: `${16 + i * 8}px`,
                filter: "blur(1px)"
              }}
            >
              {["01", "[]", "<>", "::", "//", "{}", "10", "!!"][i % 8]}
            </motion.div>
          ))}
        </div>
      </div>

      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 30, filter: "blur(15px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, filter: "blur(15px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
