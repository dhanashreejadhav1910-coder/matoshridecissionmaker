import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BarChart2, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6 max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-wider mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          SYSTEM OPERATIONAL
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-black leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 neon-text">
          MATOSHRI
          <br />
          <span className="text-primary">DECISION ENGINE</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light border-l-2 border-primary/30 pl-6 text-left md:text-center md:border-l-0 md:pl-0">
          Make Decisions in Seconds — Engineered for Matoshri.
          <br />
          Secure, real-time polling platform for the next generation of engineers.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link href="/create">
            <Button size="lg" className="h-14 px-8 text-lg font-mono bg-primary text-black hover:bg-primary/90 hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] border-0">
              INITIATE POLL <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-mono border-white/20 hover:bg-white/5 hover:border-primary/50 hover:text-primary transition-all">
              VIEW DASHBOARD
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl pt-12">
        {[
          {
            icon: Zap,
            title: "Real-Time Sync",
            desc: "WebSocket powered updates pushed instantly to all connected clients."
          },
          {
            icon: ShieldCheck,
            title: "Secure Voting",
            desc: "Engineered to prevent duplicates and ensure data integrity."
          },
          {
            icon: BarChart2,
            title: "Live Analytics",
            desc: "Dynamic visualization of results as they happen."
          }
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + idx * 0.1 }}
            className="glass-panel p-6 rounded-lg tech-card group hover:bg-white/5 transition-colors"
          >
            <feature.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
