import { usePollStore } from "@/lib/store";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, ExternalLink, Activity, Clock, TrendingUp } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

export default function Dashboard() {
  const { polls, deletePoll } = usePollStore();

  return (
    <div className="space-y-10 py-6">
      <motion.div 
        initial={{ opacity: 0, x: -30 }} 
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8"
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-8 h-8 text-primary animate-pulse" />
            <h1 className="text-5xl font-display font-black text-white tracking-tighter neon-text">MISSION CONTROL</h1>
          </div>
          <p className="text-muted-foreground font-mono uppercase tracking-[0.4em] text-sm font-bold flex items-center gap-2">
            System Overview // <span className="text-primary">{polls.length}</span> Operational Nodes Detected
          </p>
        </div>
        <Link href="/create">
          <Button className="bg-primary text-black hover:bg-primary/90 h-14 px-8 font-display tracking-widest font-black shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all active:scale-95 border-0">
            + INITIALIZE NEW NODE
          </Button>
        </Link>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {polls.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-32 text-center glass-panel border-dashed border-white/10 rounded-2xl bg-black/40"
            >
              <div className="inline-block p-6 rounded-full bg-white/5 border border-white/5 mb-6">
                <TrendingUp className="w-12 h-12 text-muted-foreground/30" />
              </div>
              <p className="text-muted-foreground font-mono tracking-[0.3em] uppercase mb-6 font-bold">No active computation cycles detected</p>
              <Link href="/create">
                <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary/10 tracking-widest font-mono">
                  INITIALIZE PRIMARY PROTOCOL
                </Button>
              </Link>
            </motion.div>
          ) : (
            polls.map((poll) => (
              <motion.div
                key={poll.id}
                variants={item}
                layout
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
              >
                <Card className="glass-panel border-white/10 bg-black/60 h-full flex flex-col hover:border-primary/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] transition-all duration-500 group relative tech-card overflow-hidden rounded-xl">
                  <div className="scan-line opacity-0 group-hover:opacity-100" />
                  <CardHeader className="pb-4 relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-mono text-primary font-black tracking-widest bg-primary/10 px-2 py-0.5 rounded border border-primary/20 w-fit">
                          NODE_{poll.id}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1 font-bold uppercase tracking-wider">
                        <Clock className="w-3 h-3" /> {formatDistanceToNow(new Date(poll.createdAt))} AGO
                      </span>
                    </div>
                    <CardTitle className="text-2xl font-bold leading-tight line-clamp-2 min-h-[4rem] group-hover:text-primary transition-colors duration-500 font-display tracking-tight">
                      {poll.question}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="flex-1 space-y-6 relative z-10">
                    <div className="flex items-end gap-3 border-l-2 border-primary/30 pl-4 py-2 bg-white/5 rounded-r-lg">
                      <span className="text-5xl font-display text-white tracking-tighter">{poll.totalVotes}</span>
                      <div className="flex flex-col mb-1">
                        <span className="text-[10px] text-primary/70 font-mono font-black tracking-[0.2em] uppercase">VOTES</span>
                        <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">RECORDED</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4 pt-2">
                      {poll.options.slice(0, 3).map(opt => {
                        const percent = poll.totalVotes > 0 ? (opt.votes / poll.totalVotes) * 100 : 0;
                        return (
                          <div key={opt.id} className="space-y-2">
                            <div className="flex justify-between text-[10px] font-mono tracking-widest font-bold uppercase">
                              <span className="text-muted-foreground truncate max-w-[70%]">{opt.text}</span>
                              <span className="text-primary">{Math.round(percent)}%</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${percent}%` }}
                                transition={{ duration: 1.5, ease: "circOut" }}
                                className="h-full bg-gradient-to-r from-primary/50 to-primary shadow-[0_0_10px_rgba(0,240,255,0.4)]" 
                              />
                            </div>
                          </div>
                        )
                      })}
                      {poll.options.length > 3 && (
                        <p className="text-[10px] text-center text-primary/40 font-mono font-bold tracking-[0.3em] pt-2 italic">
                          + {poll.options.length - 3} ADDITIONAL PARAMETERS
                        </p>
                      )}
                    </div>
                  </CardContent>

                  <CardFooter className="border-t border-white/10 pt-6 pb-6 gap-3 relative z-10">
                    <Link href={`/poll/${poll.id}`} className="flex-1">
                      <Button variant="outline" className="w-full border-white/10 bg-white/5 hover:bg-primary hover:text-black hover:border-primary transition-all duration-500 font-mono font-bold tracking-widest h-12">
                        <ExternalLink className="w-4 h-4 mr-2" /> ACCESS
                      </Button>
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/20 h-12 w-12 transition-all active:scale-90"
                      onClick={() => {
                        if(confirm("TERMINATE NODE DATA PERMANENTLY?")) deletePoll(poll.id);
                      }}
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
