import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { usePollStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Check, Share2, Clock, AlertTriangle, ArrowLeft, Trophy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { clsx } from "clsx";

const AnimatedNumber = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = displayValue;
    const end = value;
    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(start + (end - start) * progress);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return <span>{displayValue}</span>;
};

export default function PollView() {
  const [match, params] = useRoute("/poll/:id");
  const [_, setLocation] = useLocation();
  const { getPoll, vote } = usePollStore();
  const { toast } = useToast();
  
  const pollId = params?.id;
  const poll = getPoll(pollId || "");
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (!poll) {
      toast({
        title: "SYSTEM ERROR",
        description: "Poll sequence not found in database.",
        variant: "destructive"
      });
      setLocation("/dashboard");
    }
  }, [poll, setLocation, toast]);

  if (!poll) return null;

  const handleVote = () => {
    if (selectedOptions.length === 0) return;
    
    selectedOptions.forEach(optId => vote(poll.id, optId));
    
    setHasVoted(true);
    setShowResults(true);
    toast({
      title: "VOTE REGISTERED",
      description: "Data synchronized across neural network.",
    });
  };

  const toggleOption = (id: string) => {
    if (hasVoted) return;
    if (poll.allowMultiple) {
      setSelectedOptions(prev => 
        prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      );
    } else {
      setSelectedOptions([id]);
    }
  };

  const COLORS = ['#00f0ff', '#8a2be2', '#ff00ff', '#00ff9f', '#ffcc00'];
  const maxVotes = Math.max(...poll.options.map(o => o.votes), 1);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/dashboard")}
          className="text-muted-foreground hover:text-primary transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> 
          RETURN TO MISSION CONTROL
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="glass-panel border-white/10 bg-black/60 overflow-hidden tech-card group">
            <div className="scan-line" />
            <CardHeader className="relative pb-8 border-b border-white/5">
              <div className="flex justify-between items-start gap-4">
                <CardTitle className="text-3xl md:text-4xl font-display leading-tight text-white neon-text">
                  {poll.question}
                </CardTitle>
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="px-3 py-1 rounded font-mono text-xs border border-primary/50 text-primary bg-primary/10 shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                >
                  LIVE_FEED
                </motion.div>
              </div>
            </CardHeader>

            <CardContent className="pt-8 space-y-4">
              <AnimatePresence mode="wait">
                {!showResults ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {poll.options.map((option, idx) => {
                      const isSelected = selectedOptions.includes(option.id);
                      return (
                        <motion.div
                          key={option.id}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.1 }}
                          onClick={() => toggleOption(option.id)}
                          className={clsx(
                            "relative p-6 rounded-lg border-2 cursor-pointer transition-all duration-300 group overflow-hidden",
                            isSelected 
                              ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(0,240,255,0.2)]" 
                              : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10"
                          )}
                        >
                          <div className="flex items-center justify-between relative z-10">
                            <span className={clsx(
                              "font-display text-xl tracking-wide transition-colors",
                              isSelected ? "text-white" : "text-muted-foreground group-hover:text-white"
                            )}>
                              {option.text}
                            </span>
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black shadow-lg"
                              >
                                <Check className="w-5 h-5 stroke-[3px]" />
                              </motion.div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6"
                  >
                    {poll.options.map((option, idx) => {
                      const percent = poll.totalVotes > 0 ? (option.votes / poll.totalVotes) * 100 : 0;
                      const isLeader = option.votes === maxVotes && poll.totalVotes > 0;
                      return (
                        <div key={option.id} className="space-y-2">
                          <div className="flex justify-between items-center px-1">
                            <span className={clsx("font-display text-lg flex items-center gap-2", isLeader ? "text-primary" : "text-white")}>
                              {isLeader && <Trophy className="w-4 h-4" />} {option.text}
                            </span>
                            <span className="font-mono text-primary">
                              <AnimatedNumber value={Math.round(percent)} />%
                            </span>
                          </div>
                          <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10 p-[2px]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percent}%` }}
                              transition={{ duration: 1.5, ease: "circOut" }}
                              className={clsx(
                                "h-full rounded-full relative",
                                isLeader ? "bg-primary" : "bg-white/30"
                              )}
                            >
                              {isLeader && (
                                <motion.div 
                                  animate={{ opacity: [0.5, 1, 0.5] }}
                                  transition={{ duration: 1, repeat: Infinity }}
                                  className="absolute inset-0 bg-white/20 blur-sm"
                                />
                              )}
                            </motion.div>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>

            <CardFooter className="pt-10 pb-8 flex flex-col items-center gap-4">
              {!showResults ? (
                <Button 
                  size="lg" 
                  className="w-full max-w-sm h-14 bg-primary text-black font-black font-display tracking-[0.2em] hover:bg-primary/80 hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                  onClick={handleVote}
                  disabled={selectedOptions.length === 0}
                >
                  TRANSMIT VOTE
                </Button>
              ) : (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-primary font-mono tracking-widest text-sm animate-pulse"
                >
                  // DATA STREAM SYNCHRONIZED
                </motion.p>
              )}
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-panel border-white/10 bg-black/60 tech-card group">
            <CardHeader>
              <CardTitle className="text-xs font-mono text-primary/60 uppercase tracking-[0.3em]">
                NEURAL_STATS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center p-6 bg-white/5 rounded-lg border border-white/5 group-hover:border-primary/20 transition-colors">
                <p className="text-xs font-mono text-muted-foreground mb-2">AGGREGATED DATA</p>
                <div className="text-5xl font-display text-white neon-text">
                  <AnimatedNumber value={poll.totalVotes} />
                </div>
                <p className="text-[10px] font-mono text-primary/50 mt-2">VOTES RECORDED</p>
              </div>
              
              <Button 
                variant="outline" 
                className="w-full border-primary/30 text-primary hover:bg-primary hover:text-black font-mono tracking-wider transition-all"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast({ title: "UPLINK COPIED", description: "Secure link ready for distribution." });
                }}
              >
                <Share2 className="w-4 h-4 mr-2" /> BROADCAST LINK
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
