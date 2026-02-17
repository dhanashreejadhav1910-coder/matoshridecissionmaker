import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BarChart2, ShieldCheck, Zap, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] text-center space-y-12">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8 max-w-4xl"
      >
        <motion.div variants={item} className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-[0.2em] mb-4 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
          </span>
          ENGINEERING PROTOCOL V1.0 // ACTIVE_NODE
        </motion.div>
        
        <motion.h1 variants={item} className="text-7xl md:text-9xl font-display font-black leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/20 neon-text tracking-tighter">
          MATOSHRI
          <br />
          <span className="text-primary italic">DECISION ENGINE</span>
        </motion.h1>
        
        <motion.p variants={item} className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light border-l-2 border-primary/30 pl-8 text-left md:text-center md:border-l-0 md:pl-0">
          Advanced computational consensus for the engineering elite at Matoshri.
          <br />
          <span className="text-primary/70 font-mono text-sm uppercase mt-4 block tracking-[0.3em] font-medium">Empowering MCERC Excellence</span>
        </motion.p>

        <motion.div variants={item} className="flex flex-col sm:flex-row gap-8 justify-center pt-10">
          <Link href="/create">
            <Button size="lg" className="h-18 px-12 text-xl font-mono bg-primary text-black hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(0,240,255,0.4)] border-0 group relative overflow-hidden rounded-md">
              <span className="relative z-10 flex items-center font-bold tracking-widest">
                INITIALIZE POLL <ArrowRight className="ml-3 w-7 h-7 group-hover:translate-x-2 transition-transform duration-500" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-white/30"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" size="lg" className="h-18 px-12 text-xl font-mono border-white/20 bg-white/5 hover:bg-white/10 hover:border-primary/50 hover:text-primary active:scale-95 transition-all rounded-md backdrop-blur-sm tracking-widest">
              COMMAND CENTER
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl pt-24"
      >
        {[
          {
            icon: Zap,
            title: "Neural Sync",
            desc: "Sub-millisecond result distribution via ultra-low latency WebSocket architecture."
          },
          {
            icon: ShieldCheck,
            title: "Encryption Layer",
            desc: "Military-grade identity masking protocols ensuring absolute anonymous discourse."
          },
          {
            icon: BarChart2,
            title: "Data Visualization",
            desc: "High-fidelity computational analysis with dynamic rendering of complex datasets."
          }
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            variants={item}
            whileHover={{ y: -10 }}
            className="glass-panel p-10 rounded-2xl tech-card group hover:bg-white/10 transition-all duration-700 cursor-default border-white/5"
          >
            <div className="scan-line opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-xl bg-primary/5 flex items-center justify-center mb-8 border border-primary/20 group-hover:border-primary/50 transition-all duration-500 group-hover:bg-primary/10">
                <feature.icon className="w-8 h-8 text-primary group-hover:scale-125 transition-all duration-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-display tracking-tight text-white group-hover:text-primary transition-colors">{feature.title}</h3>
              <p className="text-muted-foreground text-base leading-relaxed font-sans font-medium">{feature.desc}</p>
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-4xl font-black group-hover:opacity-20 transition-opacity">0{idx + 1}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
