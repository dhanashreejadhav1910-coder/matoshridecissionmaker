import { usePollStore } from "@/lib/store";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, ExternalLink, BarChart2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function Dashboard() {
  const { polls, deletePoll } = usePollStore();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-display font-bold text-white mb-2">MISSION CONTROL</h1>
          <p className="text-muted-foreground font-mono">System Overview // {polls.length} Active Modules</p>
        </div>
        <Link href="/create">
          <Button className="bg-primary text-black hover:bg-primary/80 font-mono">
            + NEW POLL
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {polls.length === 0 ? (
          <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-lg">
            <p className="text-muted-foreground font-mono">NO ACTIVE POLLS DETECTED</p>
            <Link href="/create">
              <Button variant="link" className="text-primary">Initialize First Poll</Button>
            </Link>
          </div>
        ) : (
          polls.map((poll, idx) => (
            <motion.div
              key={poll.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="glass-panel border-white/10 bg-black/40 h-full flex flex-col hover:border-primary/30 transition-colors group">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-mono text-primary/70 border border-primary/20 px-2 py-0.5 rounded">
                      ID: {poll.id}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {formatDistanceToNow(new Date(poll.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-medium leading-tight line-clamp-2 min-h-[3.5rem]">
                    {poll.question}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-4xl font-display text-white">{poll.totalVotes}</span>
                    <span className="text-sm text-muted-foreground font-mono mb-2">TOTAL VOTES</span>
                  </div>
                  
                  {/* Mini Chart Preview */}
                  <div className="space-y-2">
                    {poll.options.slice(0, 3).map(opt => {
                      const percent = poll.totalVotes > 0 ? (opt.votes / poll.totalVotes) * 100 : 0;
                      return (
                        <div key={opt.id} className="space-y-1">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{opt.text}</span>
                            <span>{Math.round(percent)}%</span>
                          </div>
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary/70" 
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                    {poll.options.length > 3 && (
                      <p className="text-[10px] text-center text-muted-foreground pt-1">
                        + {poll.options.length - 3} more options
                      </p>
                    )}
                  </div>
                </CardContent>

                <CardFooter className="border-t border-white/5 pt-4 gap-2">
                  <Link href={`/poll/${poll.id}`} className="flex-1">
                    <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 hover:text-white">
                      <ExternalLink className="w-3 h-3 mr-2" /> OPEN
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={() => deletePoll(poll.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
