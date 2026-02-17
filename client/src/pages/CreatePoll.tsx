import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { usePollStore } from "@/lib/store";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Plus, Trash2, Save, Clock, Shield } from "lucide-react";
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
    // Simulate network delay for effect
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const options = data.options.map((o: any) => o.value).filter(Boolean);
    
    if (options.length < 2) {
      toast({
        title: "Error",
        description: "You need at least 2 options to create a poll.",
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
      title: "Poll Initialized",
      description: "Redirecting to mission control...",
    });

    setLocation(`/poll/${id}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="glass-panel border-white/10 bg-black/40">
          <CardHeader className="border-b border-white/10 pb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-8 bg-primary rounded-sm" />
              <CardTitle className="text-3xl font-display tracking-widest text-white">
                NEW POLL
              </CardTitle>
            </div>
            <CardDescription className="font-mono text-primary/70">
              CONFIGURE NEW DECISION PARAMETERS
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-2">
                <Label htmlFor="question" className="text-base font-mono uppercase text-primary">Poll Question</Label>
                <Input
                  id="question"
                  {...register("question", { required: "Question is required" })}
                  className="bg-white/5 border-white/10 text-lg h-12 focus:border-primary/50 focus:ring-primary/20"
                  placeholder="e.g., What is the best programming language?"
                />
                {errors.question && <span className="text-red-500 text-xs font-mono">{errors.question.message as string}</span>}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-mono uppercase text-primary">Options</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => append({ value: "" })}
                    className="h-8 font-mono text-xs border-primary/30 text-primary hover:bg-primary/10"
                  >
                    <Plus className="w-3 h-3 mr-1" /> ADD OPTION
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {fields.map((field, index) => (
                    <motion.div 
                      key={field.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex gap-2"
                    >
                      <div className="flex items-center justify-center w-8 h-12 bg-white/5 rounded text-muted-foreground font-mono text-sm">
                        {index + 1}
                      </div>
                      <Input
                        {...register(`options.${index}.value`, { required: true })}
                        className="bg-white/5 border-white/10 h-12 focus:border-primary/50"
                        placeholder={`Option ${index + 1}`}
                      />
                      {fields.length > 2 && (
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => remove(index)}
                          className="h-12 w-12 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="flex items-center gap-2 font-mono text-white">
                      <Shield className="w-4 h-4 text-primary" /> ANONYMOUS
                    </Label>
                    <p className="text-xs text-muted-foreground">Hide voter identities</p>
                  </div>
                  <Switch {...register("isAnonymous")} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="flex items-center gap-2 font-mono text-white">
                      <Save className="w-4 h-4 text-secondary" /> MULTI-SELECT
                    </Label>
                    <p className="text-xs text-muted-foreground">Allow multiple answers</p>
                  </div>
                  <Switch {...register("allowMultiple")} />
                </div>
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-14 text-lg font-display tracking-wider bg-primary text-black hover:bg-primary/90 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                >
                  {isSubmitting ? "INITIALIZING..." : "LAUNCH POLL SYSTEM"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
