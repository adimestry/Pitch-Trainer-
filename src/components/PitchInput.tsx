import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, Send, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PitchInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
  initialValue?: string;
}

export const PitchInput: React.FC<PitchInputProps> = ({ onSubmit, isLoading, initialValue = "" }) => {
  const [text, setText] = useState(initialValue);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  useEffect(() => {
    setText(initialValue);
  }, [initialValue]);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const timeEstimate = Math.ceil(wordCount / 150 * 60); // Assuming 150 wpm

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      mediaRecorder.current.onstop = async () => {
        // In a real app, we'd send this to a transcription service.
        // For this demo, we'll simulate transcription or just use the text area.
        // Since we don't have a transcription API easily available here, 
        // we'll just stop recording and maybe show a placeholder or prompt.
        setIsRecording(false);
        alert("Recording stopped. In a full version, this would be transcribed. Please type your pitch for evaluation.");
      };

      mediaRecorder.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex justify-between items-end mb-2">
        <div className="flex gap-8 text-[10px] uppercase tracking-widest font-mono text-muted">
          <span>Clarity</span>
          <span>Problem</span>
          <span>Market</span>
          <span>Excitement</span>
          <span>Credibility</span>
        </div>
        <div className="text-[10px] font-mono text-muted">
          {wordCount} WORDS / ~{timeEstimate}S
        </div>
      </div>

      <div className="relative group">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your 1-minute pitch here..."
          className="w-full h-80 p-10 glass focus:outline-none focus:border-accent/50 focus:bg-paper/60 transition-all duration-500 resize-none font-serif text-xl leading-relaxed group-hover:border-ink/20 placeholder:text-muted/30"
          disabled={isLoading}
        />
        
        <div className="absolute bottom-8 right-8 flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={isRecording ? handleStopRecording : handleStartRecording}
            className={`w-14 h-14 flex items-center justify-center border transition-all ${isRecording ? 'bg-danger border-danger text-paper shadow-[0_0_30px_rgba(239,68,68,0.4)]' : 'glass hover:border-accent hover:text-accent'}`}
            title={isRecording ? "Stop Recording" : "Record Pitch"}
          >
            {isRecording ? <Square size={20} fill="currentColor" /> : <Mic size={20} />}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSubmit(text)}
            disabled={isLoading || !text.trim()}
            className="px-8 h-14 bg-accent text-paper border border-accent flex items-center gap-4 transition-all hover:brightness-110 disabled:opacity-50 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
          >
            {isLoading ? (
              <RefreshCw size={20} className="animate-spin" />
            ) : (
              <>
                <span className="uppercase tracking-[0.3em] text-[10px] font-mono font-bold">Analyze Narrative</span>
                <Send size={16} />
              </>
            )}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.3em] text-danger"
          >
            <div className="flex gap-1">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{ height: [4, 12, 4] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                  className="w-[2px] bg-danger"
                />
              ))}
            </div>
            Capturing Audio Stream...
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
