import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { usePollStore } from "@/lib/store";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Shield, Settings, Zap, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function CreatePoll() {
  const [_, setLocation] = useLocation();
  const { addPoll } = usePollStore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      question: "",
      options: [{ value: "" }, { value: "" }],
      isAnonymous: true,
      allowMultiple: false,
      expiresAt: "",
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "options"
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const options = data.options.map((o: any) => o.value).filter(Boolean);
    
    if (options.length < 2) {
      toast({
        title: "INITIALIZATION FAILED",
        description: "Protocol requires minimum 2 operational parameters.",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }

    const id = addPoll({
      question: data.question,
      options,
      isAnonymous: data.isAnonymous,
      allowMultiple: data.allowMultiple,
      expiresAt: data.expiresAt || undefined,
    });

    toast({
      title: "UPLINK ESTABLISHED",
      description: "Redirecting to primary control terminal...",
    });

    setLocation(`/poll/${id}`);
  };

  return (
    <div className="max-w-3xl mx-auto py-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Card className="glass-panel border-white/10 bg-black/60 tech-card group overflow-visible">
          <div className="scan-line" />
          <CardHeader className="border-b border-white/10 pb-8 relative z-20">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-3 h-10 bg-primary rounded-sm shadow-[0_0_15px_rgba(0,240,255,0.5)]" />
              <div>
                <CardTitle className="text-4xl font-display tracking-widest text-white neon-text">
                  INITIALIZE POLL
                </CardTitle>
                <CardDescription className="font-mono text-primary/70 tracking-widest mt-1 text-xs uppercase font-bold">
                  MCERC DECISION PROTOCOL // CONFIGURATION_MODE
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-10 space-y-10 relative z-20">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
              <div className="space-y-4 group/field">
                <Label htmlFor="question" className="text-sm font-mono uppercase tracking-[0.3em] text-primary/80 group-focus-within/field:text-primary transition-colors flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Core Question
                </Label>
                <div className="relative">
                  <Input
                    id="question"
                    {...register("question", { required: "Mandatory input required" })}
                    className="bg-white/5 border-white/10 text-xl h-16 focus:border-primary/50 focus:ring-primary/20 transition-all font-medium pl-6"
                    placeholder="Enter the query for computation..."
                  />
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-primary/30 origin-left scale-x-0 group-focus-within/field:scale-x-100 transition-transform duration-700" />
                </div>
                <AnimatePresence>
                  {errors.question && (
                    <motion.p 
                      initial={{ opacity: 0, x: -10 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      exit={{ opacity: 0 }}
                      className="text-destructive text-xs font-mono font-bold tracking-widest"
                    >
                      !! {errors.question.message as string}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <Label className="text-sm font-mono uppercase tracking-[0.3em] text-primary/80 flex items-center gap-2">
                    <Settings className="w-4 h-4" /> Parameters
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => append({ value: "" })}
                    className="h-10 font-mono text-xs border-primary/30 text-primary hover:bg-primary/20 active:scale-95 transition-all px-4"
                  >
                    <Plus className="w-4 h-4 mr-2" /> ADD PARAMETER
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {fields.map((field, index) => (
                      <motion.div 
                        key={field.id}
                        layout
                        initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                        className="flex gap-4 group/opt"
                      >
                        <div className="flex items-center justify-center w-12 h-14 bg-white/5 rounded-md border border-white/10 text-primary font-mono text-lg font-bold transition-all group-focus-within/opt:border-primary/50 group-focus-within/opt:bg-primary/10">
                          {index + 1}
                        </div>
                        <Input
                          {...register(`options.${index}.value`, { required: true })}
                          className="bg-white/5 border-white/10 h-14 focus:border-primary/50 transition-all text-lg font-medium"
                          placeholder={`Option value ${index + 1}`}
                        />
                        {fields.length > 2 && (
                          <Button
                            type="button"
                            variant="ghost"
                            onClick={() => remove(index)}
                            className="h-14 w-14 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-inner">
                <div className="flex items-center justify-between group/toggle">
                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-2 font-mono text-white text-sm tracking-widest group-hover/toggle:text-primary transition-colors cursor-pointer">
                      <Shield className="w-4 h-4 text-primary" /> ANONYMOUS_LAYER
                    </Label>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Mask all identifier metadata</p>
                  </div>
                  <Switch {...register("isAnonymous")} className="data-[state=checked]:bg-primary" />
                </div>

                <div className="flex items-center justify-between group/toggle">
                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-2 font-mono text-white text-sm tracking-widest group-hover/toggle:text-secondary transition-colors cursor-pointer">
                      <Zap className="w-4 h-4 text-secondary" /> MULTI_COMPUTATION
                    </Label>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Allow concurrent selections</p>
                  </div>
                  <Switch {...register("allowMultiple")} className="data-[state=checked]:bg-secondary" />
                </div>
              </div>

              <div className="pt-6">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-18 text-xl font-display tracking-[0.3em] bg-primary text-black hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(0,240,255,0.4)] border-0 relative overflow-hidden group"
                >
                  <span className="relative z-10 font-black">
                    {isSubmitting ? "SYNCING TO NODE..." : "LAUNCH DECISION PROTOCOL"}
                  </span>
                  <motion.div 
                    className="absolute inset-0 bg-white/30"
                    initial={{ x: "-100%" }}
                    animate={isSubmitting ? { x: ["-100%", "100%"] } : { x: "-100%" }}
                    transition={isSubmitting ? { duration: 1, repeat: Infinity } : { duration: 0.5 }}
                  />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
