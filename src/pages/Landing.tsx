import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Map, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { healthAPI } from '@/api/endpoints';

export default function Landing() {
  const [systemStatus, setSystemStatus] = useState<'operational' | 'degraded' | 'down'>('operational');

  useEffect(() => {
    healthAPI.getStatus()
      .then(() => setSystemStatus('operational'))
      .catch(() => setSystemStatus('down'));
  }, []);

  const features = [
    {
      icon: Activity,
      title: 'AI-Powered Triage',
      description: 'Get instant symptom analysis and risk assessment powered by advanced AI.',
    },
    {
      icon: Map,
      title: 'Find Nearby Services',
      description: 'Locate clinics, pharmacies, and diagnostic centers with interactive maps.',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your health data is protected with enterprise-grade security.',
    },
    {
      icon: Zap,
      title: 'Fast & Accurate',
      description: 'Receive clinical-grade recommendations in seconds, not hours.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 pt-20 pb-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <StatusBadge status={systemStatus} className="mb-6" />
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Your Health,{' '}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Simplified
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Advanced AI-powered healthcare triage and referral system. 
              Get expert guidance, find nearby services, and access care faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/triage">
                <Button size="lg" className="w-full sm:w-auto gap-2 shadow-glow hover-lift">
                  <Activity className="w-5 h-5" />
                  Start Triage
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 hover-lift">
                  <Map className="w-5 h-5" />
                  Find Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Healthcare Access, Reimagined
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Combining cutting-edge AI with empathetic care to deliver 
              fast, accurate, and accessible healthcare guidance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full hover-lift hover-glow transition-all">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Experience the future of healthcare access today.
            </p>
            <Link to="/triage">
              <Button size="lg" variant="secondary" className="gap-2 hover-lift">
                <Activity className="w-5 h-5" />
                Begin Your Triage
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
