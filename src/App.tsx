import { useState, useEffect, useRef } from 'react';
import { PitchInput } from './components/PitchInput';
import { EvaluationResults } from './components/EvaluationResults';
import { evaluatePitch } from './services/aiService';
import { EvaluationResult } from './types';
import { Volume2, VolumeX, Info, History, Sparkles, ShieldCheck, Zap, Github, Instagram, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TeamMember = ({ name, github, insta }: { name: string, github: string, insta: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`hover:text-accent transition-colors underline underline-offset-4 decoration-accent/30 hover:decoration-accent ${isOpen ? 'text-accent' : ''}`}
      >
        {name}
      </button>
      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-[80]" 
              onClick={() => setIsOpen(false)} 
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 glass p-4 z-[90] shadow-2xl"
            >
              <div className="space-y-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted mb-2">Connect</p>
                <a 
                  href={github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between group/link text-xs hover:text-accent transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Github size={14} />
                    <span>GitHub</span>
                  </div>
                  <ExternalLink size={10} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
                <a 
                  href={insta} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between group/link text-xs hover:text-accent transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Instagram size={14} />
                    <span>Instagram</span>
                  </div>
                  <ExternalLink size={10} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 glass rotate-45 border-t-0 border-l-0" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const STAGES = [
  "Analyzing clarity and structure...",
  "Evaluating problem-solution fit...",
  "Assessing market opportunity...",
  "Measuring emotional resonance...",
  "Verifying credibility markers...",
  "Finalizing editorial verdict..."
];

export default function App() {
  const [currentResult, setCurrentResult] = useState<EvaluationResult | null>(null);
  const [previousResult, setPreviousResult] = useState<EvaluationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.03;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingStage((prev) => (prev + 1) % STAGES.length);
      }, 2000);
    } else {
      setLoadingStage(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const handleSubmit = async (text: string) => {
    setIsLoading(true);
    try {
      const result = await evaluatePitch(text);
      if (currentResult) {
        setPreviousResult(currentResult);
      }
      setCurrentResult(result);
      setTimeout(() => {
        const resultsEl = document.getElementById('results-section');
        resultsEl?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    } catch (error) {
      console.error("Evaluation failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-ink selection:text-paper relative overflow-x-hidden">
      <div className="noise-overlay" />
      
      {/* Navigation Rail */}
      <nav className="fixed top-0 left-0 w-full h-20 glass z-50 px-8 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-10 h-10 bg-accent flex items-center justify-center text-paper font-display font-bold text-xl"
          >
            P.
          </motion.div>
          <div className="h-6 w-[1px] bg-ink/10" />
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-muted hidden md:block">Narrative Intelligence / v1.0.4</span>
        </div>
        
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="group flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.4em] hover:text-accent transition-all"
          >
            <History size={14} className="group-hover:rotate-[-10deg] transition-transform" />
            <span className="hidden sm:inline">Archives</span>
          </button>
          <button 
            onClick={toggleMusic}
            className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center hover:border-accent hover:text-accent transition-all bg-paper/20 backdrop-blur-sm"
          >
            {isMusicPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        {/* Hero Section */}
        <header className="mb-48 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
              <h1 className="text-8xl md:text-[14rem] font-display tracking-tighter leading-[0.8] uppercase">
                The<br />
                <span className="text-accent italic">Perfect</span><br />
                Pitch
              </h1>
              <div className="max-w-md pb-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-[1px] bg-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-accent">Founder Series</span>
                </div>
                <p className="text-xl md:text-2xl font-serif italic text-muted leading-relaxed">
                  A high-fidelity environment for architecting startup narratives. 
                  Refine your vision through the lens of institutional heuristics.
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Decorative background element */}
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
        </header>

        {/* Bento Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-48">
          <div className="md:col-span-2 glass p-10 space-y-8 group hover:border-accent/30 transition-all">
            <div className="w-12 h-12 glass-accent flex items-center justify-center text-accent">
              <Sparkles size={24} />
            </div>
            <div className="space-y-4">
              <h3 className="font-display text-3xl italic">Linguistic Precision</h3>
              <p className="text-muted leading-relaxed">Our engine dissects your pitch across 5 core dimensions, identifying the exact moments of friction in your narrative.</p>
            </div>
          </div>
          
          <div className="glass p-10 space-y-8 group hover:border-accent/30 transition-all">
            <div className="w-12 h-12 glass-accent flex items-center justify-center text-accent">
              <ShieldCheck size={24} />
            </div>
            <div className="space-y-4">
              <h3 className="font-display text-xl italic uppercase">Institutional</h3>
              <p className="text-sm text-muted">Feedback calibrated to top-tier VC expectations.</p>
            </div>
          </div>

          <div className="glass p-10 space-y-8 group hover:border-accent/30 transition-all">
            <div className="w-12 h-12 glass-accent flex items-center justify-center text-accent">
              <Zap size={24} />
            </div>
            <div className="space-y-4">
              <h3 className="font-display text-xl italic uppercase">Real-time</h3>
              <p className="text-sm text-muted">Instant iteration cycles for rapid evolution.</p>
            </div>
          </div>
        </section>

        {/* Main Workspace */}
        <main className="space-y-32">
          <section className="relative">
            <div className="flex items-center gap-4 mb-12">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted">01 / Workspace</span>
              <div className="h-[1px] flex-1 bg-ink/10" />
            </div>
            
            <PitchInput 
              onSubmit={handleSubmit} 
              isLoading={isLoading} 
              initialValue={currentResult?.pitch_text}
            />

            {/* Loading Overlay */}
            <AnimatePresence>
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-paper/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-12"
                >
                  <div className="w-64 h-[2px] bg-ink/10 mb-8 relative overflow-hidden">
                    <motion.div
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-0 bg-ink"
                    />
                  </div>
                  <motion.p
                    key={loadingStage}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xs font-mono uppercase tracking-[0.3em]"
                  >
                    {STAGES[loadingStage]}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Results Section */}
          <section id="results-section" className="relative scroll-mt-32">
            <AnimatePresence>
              {currentResult && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center gap-4 mb-12">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-muted">02 / Analysis Report</span>
                    <div className="h-[1px] flex-1 bg-ink/10" />
                  </div>
                  <EvaluationResults 
                    result={currentResult} 
                    previousResult={previousResult} 
                  />
                  
                  <div className="mt-32 flex flex-col items-center gap-6">
                    <p className="text-sm italic text-muted">Ready to refine further?</p>
                    <button
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="group flex items-center gap-4 px-12 py-4 border-2 border-ink uppercase text-xs font-mono tracking-[0.3em] hover:bg-ink hover:text-paper transition-all"
                    >
                      <span>Back to top</span>
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        ↑
                      </motion.span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-64 pt-16 border-t-[4px] border-ink">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <h2 className="text-4xl font-display italic">Pitch Trainer</h2>
              <p className="text-sm text-muted max-w-sm leading-relaxed">
                The definitive environment for startup narrative development. 
                Built for founders who believe that clarity is the ultimate competitive advantage.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-ink">Resources</h4>
              <ul className="text-xs space-y-2 text-muted uppercase tracking-wider">
                <li><a href="#" className="hover:text-ink transition-colors">Pitch Deck Guide</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">Investor Database</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">Founder Community</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-ink">Legal</h4>
              <ul className="text-xs space-y-2 text-muted uppercase tracking-wider">
                <li><a href="#" className="hover:text-ink transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-mono uppercase tracking-[0.4em] text-muted border-t border-ink/10 pt-8">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <span>© 2026 Pitch Trainer — All Rights Reserved</span>
              <div className="hidden md:block h-3 w-[1px] bg-ink/10" />
              <div className="flex items-center gap-2 normal-case tracking-normal font-serif italic text-xs">
                Built by <TeamMember name="Aditya" github="https://github.com/adimestry" insta="https://www.instagram.com/aditya_mestry_x007/" /> and <TeamMember name="Dhruv" github="https://github.com/dhruvkasar" insta="https://www.instagram.com/dhruvkasar/" />
              </div>
            </div>
            <div className="italic">Excellence in Narrative</div>
          </div>
        </footer>
      </div>

      {/* History Sidebar */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-ink/20 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-paper border-l border-ink z-[70] p-12 shadow-2xl overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-3xl font-display italic">History</h2>
                <button 
                  onClick={() => setShowHistory(false)}
                  className="text-[10px] font-mono uppercase tracking-widest hover:underline"
                >
                  Close
                </button>
              </div>
              
              <div className="space-y-12">
                {!currentResult && (
                  <p className="text-sm italic text-muted">No sessions recorded yet.</p>
                )}
                {currentResult && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-end border-b border-ink/10 pb-2">
                      <span className="text-[10px] font-mono text-muted uppercase tracking-widest">Latest Session</span>
                      <span className="text-[10px] font-mono text-muted">{new Date(currentResult.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div className="p-4 border border-ink hover:bg-ink hover:text-paper transition-all cursor-pointer group">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-2xl font-display italic">{currentResult.overall_grade}</span>
                        <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">Grade</span>
                      </div>
                      <p className="text-xs line-clamp-2 italic opacity-80">"{currentResult.pitch_text}"</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
