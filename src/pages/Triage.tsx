import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, AlertCircle, CheckCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { triageAPI, type TriageResponse } from '@/api/endpoints';
import { useToast } from '@/hooks/use-toast';
import { triageSchema } from '@/lib/validations';

export default function Triage() {
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TriageResponse | null>(null);
  const [error, setError] = useState<string>('');
  const { toast } = useToast();

  const handleSubmit = async () => {
    setError('');

    // Validate input
    const validation = triageSchema.safeParse({ symptoms });
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Invalid input';
      setError(errorMsg);
      toast({
        title: 'Validation Error',
        description: errorMsg,
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await triageAPI.analyze({ symptoms: validation.data.symptoms });
      setResult(response.data);
      toast({
        title: 'Analysis Complete',
        description: 'Your triage results are ready.',
      });
    } catch (error) {
      toast({
        title: 'Analysis Failed',
        description: 'Unable to process your request. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (urgency: string) => {
    const colors: Record<string, string> = {
      high: 'text-destructive',
      medium: 'text-warning',
      low: 'text-success',
    };
    return colors[urgency.toLowerCase()] || 'text-muted-foreground';
  };

  const getRiskBg = (urgency: string) => {
    const backgrounds: Record<string, string> = {
      high: 'bg-destructive/10 border-destructive/20',
      medium: 'bg-warning/10 border-warning/20',
      low: 'bg-success/10 border-success/20',
    };
    return backgrounds[urgency.toLowerCase()] || 'bg-muted border-border';
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Activity className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-3">AI-Powered Triage</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Describe your symptoms and receive instant AI-powered health guidance. 
              This is not a substitute for professional medical advice.
            </p>
          </div>

          <Card className="p-8 shadow-medium">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Describe Your Symptoms
                </label>
                <Textarea
                  placeholder="E.g., I have a headache, fever, and sore throat for the past 2 days..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  rows={6}
                  className="resize-none"
                  disabled={loading}
                  maxLength={5000}
                />
                <div className="flex justify-between items-center mt-1">
                  <span className="text-xs text-muted-foreground">
                    {symptoms.length}/5000 characters
                  </span>
                  {error && (
                    <span className="text-xs text-destructive">{error}</span>
                  )}
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={loading || !symptoms.trim()}
                className="w-full gap-2"
                size="lg"
              >
                {loading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Analyze Symptoms
                  </>
                )}
              </Button>
            </div>
          </Card>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="mt-8"
              >
                <Card className={`p-8 border-2 ${getRiskBg(result.urgency)}`}>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-full ${getRiskBg(result.urgency)}`}>
                        {result.urgency.toLowerCase() === 'low' ? (
                          <CheckCircle className={`w-6 h-6 ${getRiskColor(result.urgency)}`} />
                        ) : (
                          <AlertCircle className={`w-6 h-6 ${getRiskColor(result.urgency)}`} />
                        )}
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold mb-2">Triage Results</h2>
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-sm font-medium text-muted-foreground">
                            Urgency Level:
                          </span>
                          <span className={`text-lg font-bold uppercase ${getRiskColor(result.urgency)}`}>
                            {result.urgency}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            (Risk Score: {result.risk_score}/10)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Assessment
                        </h3>
                        <p className="text-foreground leading-relaxed">{result.reasoning}</p>
                      </div>

                      <div className="pt-4 border-t">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Recommended Action
                        </h3>
                        <p className="text-foreground font-medium leading-relaxed">
                          {result.recommended_action}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t bg-muted/30 -mx-8 -mb-8 px-8 py-4 rounded-b-lg">
                      <p className="text-sm text-muted-foreground">
                        <strong>Disclaimer:</strong> This assessment is for informational purposes only 
                        and does not constitute medical advice. Please consult a healthcare professional 
                        for proper diagnosis and treatment.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
