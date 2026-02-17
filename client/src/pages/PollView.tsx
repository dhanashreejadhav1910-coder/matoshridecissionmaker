import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { usePollStore } from "@/lib/store";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Check, Share2, Clock, AlertTriangle, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { clsx } from "clsx";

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
        title: "Error 404",
        description: "Poll sequence not found.",
        variant: "destructive"
      });
      setLocation("/dashboard");
    }
  }, [poll, setLocation, toast]);

  if (!poll) return null;

  const handleVote = () => {
    if (selectedOptions.length === 0) return;
    
    // Simulate API call
    selectedOptions.forEach(optId => vote(poll.id, optId));
    
    setHasVoted(true);
    setShowResults(true);
    toast({
      title: "Vote Recorded",
      description: "Data synced to main terminal.",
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

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied",
      description: "Ready to share via secure channels.",
    });
  };

  // Prepare data for chart
  const chartData = poll.options.map(opt => ({
    name: opt.text,
    votes: opt.votes,
    fullData: opt
  }));

  const COLORS = ['#00f0ff', '#8a2be2', '#ff00ff', '#00ff9f', '#ffcc00'];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button 
        variant="ghost" 
        onClick={() => setLocation("/dashboard")}
        className="text-muted-foreground hover:text-white mb-4"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Poll Card */}
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="glass-panel border-white/10 bg-black/40 overflow-hidden min-h-[500px] flex flex-col">
            <CardHeader className="relative overflow-hidden pb-8">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
              <div className="flex justify-between items-start gap-4">
                <CardTitle className="text-2xl md:text-3xl font-display leading-snug text-white">
                  {poll.question}
                </CardTitle>
                <div className={`px-3 py-1 rounded text-xs font-mono border ${poll.status === 'active' ? 'border-primary/50 text-primary bg-primary/10' : 'border-red-500/50 text-red-500 bg-red-500/10'}`}>
                  {poll.status === 'active' ? 'LIVE' : 'CLOSED'}
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground mt-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {new Date(poll.createdAt).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> ID: {poll.id}
                </span>
              </div>
            </CardHeader>

            <CardContent className="flex-1 space-y-4">
              {!showResults ? (
                // VOTING INTERFACE
                <div className="space-y-3">
                  {poll.options.map((option) => {
                    const isSelected = selectedOptions.includes(option.id);
                    return (
                      <motion.div
                        key={option.id}
                        whileHover={{ scale: 1.01, x: 5 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => toggleOption(option.id)}
                        className={clsx(
                          "relative p-4 rounded-md border cursor-pointer transition-all duration-200 group overflow-hidden",
                          isSelected 
                            ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(0,240,255,0.2)]" 
                            : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                        )}
                      >
                        <div className="flex items-center justify-between relative z-10">
                          <span className={clsx(
                            "font-medium text-lg",
                            isSelected ? "text-white" : "text-muted-foreground group-hover:text-white"
                          )}>
                            {option.text}
                          </span>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-black"
                            >
                              <Check className="w-4 h-4" />
                            </motion.div>
                          )}
                        </div>
                        {isSelected && (
                          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                // RESULTS INTERFACE
                <div className="h-[300px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ left: 0 }}>
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        width={100}
                        tick={{ fill: '#aaa', fontSize: 12, fontFamily: 'Rajdhani' }} 
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0a0a0f', borderColor: '#333' }}
                        itemStyle={{ color: '#fff' }}
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                      />
                      <Bar dataKey="votes" radius={[0, 4, 4, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>

            <CardFooter className="border-t border-white/10 pt-6 flex justify-between">
              {!showResults ? (
                <Button 
                  size="lg" 
                  className="w-full bg-primary text-black font-bold font-display tracking-widest hover:bg-primary/80"
                  onClick={handleVote}
                  disabled={selectedOptions.length === 0}
                >
                  CONFIRM SELECTION
                </Button>
              ) : (
                <div className="w-full text-center space-y-2">
                  <p className="text-primary font-mono animate-pulse">VOTE REGISTERED SUCCESSFULLY</p>
                  <Button variant="outline" className="w-full border-white/10" onClick={() => setShowResults(false)}>
                    Back to Vote (Dev Mode)
                  </Button>
                </div>
              )}
            </CardFooter>
          </Card>
        </motion.div>

        {/* Sidebar Info */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass-panel border-white/10 bg-black/40">
            <CardHeader>
              <CardTitle className="text-sm font-mono text-muted-foreground uppercase tracking-widest">
                System Metadata
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-sm">Total Votes</span>
                <span className="text-xl font-display text-primary">{poll.totalVotes}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-sm">Status</span>
                <span className="text-sm font-mono text-green-400">ACTIVE</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-sm">Security</span>
                <span className="text-sm font-mono text-secondary">ENCRYPTED</span>
              </div>
              
              <div className="pt-4">
                <Button 
                  variant="outline" 
                  className="w-full border-primary/30 text-primary hover:bg-primary/10"
                  onClick={copyLink}
                >
                  <Share2 className="w-4 h-4 mr-2" /> SHARE ACCESS KEY
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-panel border-white/10 bg-gradient-to-b from-primary/5 to-transparent">
            <CardContent className="pt-6 text-center">
               <div className="w-32 h-32 mx-auto bg-white/10 rounded-lg flex items-center justify-center mb-4 border border-white/20">
                 <span className="font-mono text-xs text-muted-foreground">QR CODE GEN</span>
               </div>
               <p className="text-xs font-mono text-muted-foreground">Scan for mobile terminal access</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
