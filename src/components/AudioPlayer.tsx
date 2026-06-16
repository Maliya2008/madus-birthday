/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Music, Volume2, VolumeX, Sparkles } from "lucide-react";

interface Note {
  pitch: string;
  freq: number;
  duration: number; // in beats
}

const MELODY: Note[] = [
  { pitch: "C4", freq: 261.63, duration: 0.75 },
  { pitch: "C4", freq: 261.63, duration: 0.25 },
  { pitch: "D4", freq: 293.66, duration: 1.0 },
  { pitch: "C4", freq: 261.63, duration: 1.0 },
  { pitch: "F4", freq: 349.23, duration: 1.0 },
  { pitch: "E4", freq: 329.63, duration: 2.0 },

  { pitch: "C4", freq: 261.63, duration: 0.75 },
  { pitch: "C4", freq: 261.63, duration: 0.25 },
  { pitch: "D4", freq: 293.66, duration: 1.0 },
  { pitch: "C4", freq: 261.63, duration: 1.0 },
  { pitch: "G4", freq: 392.00, duration: 1.0 },
  { pitch: "F4", freq: 349.23, duration: 2.0 },

  { pitch: "C4", freq: 261.63, duration: 0.75 },
  { pitch: "C4", freq: 261.63, duration: 0.25 },
  { pitch: "C5", freq: 523.25, duration: 1.0 },
  { pitch: "A4", freq: 440.00, duration: 1.0 },
  { pitch: "F4", freq: 349.23, duration: 1.0 },
  { pitch: "E4", freq: 329.63, duration: 1.0 },
  { pitch: "D4", freq: 293.66, duration: 1.0 },

  { pitch: "Bb4", freq: 466.16, duration: 0.75 },
  { pitch: "Bb4", freq: 466.16, duration: 0.25 },
  { pitch: "A4", freq: 440.00, duration: 1.0 },
  { pitch: "F4", freq: 349.23, duration: 1.0 },
  { pitch: "G4", freq: 392.00, duration: 1.0 },
  { pitch: "F4", freq: 349.23, duration: 2.0 },
];

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export default function AudioPlayer({ autoPlayTrigger = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentNoteIndex, setCurrentNoteIndex] = useState<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nextNoteTimeoutRef = useRef<number | null>(null);
  const playStateRef = useRef(false);

  // Stop synthetic audio
  const stopMelody = () => {
    if (nextNoteTimeoutRef.current) {
      clearTimeout(nextNoteTimeoutRef.current);
      nextNoteTimeoutRef.current = null;
    }
    setCurrentNoteIndex(null);
  };

  const playChimeNote = (freq: number, durationMs: number) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;

    // Create oscillator nodes for a pure starry sound
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const bandpass = ctx.createBiquadFilter();

    // Chime settings: blend of custom triangle and sine
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, ctx.currentTime);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, ctx.currentTime); // high harmonic

    // Set bandpass for bell tone purity
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(1000, ctx.currentTime);
    bandpass.Q.setValueAtTime(1.2, ctx.currentTime);

    // Sweet musical bell envelope
    gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.05); // quick strike
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000); // ringing decay

    // Connect modules
    osc1.connect(bandpass);
    osc2.connect(bandpass);
    bandpass.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Audio lifecycle
    osc1.start();
    osc2.start();

    osc1.stop(ctx.currentTime + durationMs / 1000);
    osc2.stop(ctx.currentTime + durationMs / 1000);
  };

  const playSequence = (noteIndex: number) => {
    if (!playStateRef.current) return;

    const currentNote = MELODY[noteIndex];
    const beatDurationMs = 500; // Tempo: 120 bpm (500ms per beat)
    const durationMs = currentNote.duration * beatDurationMs;

    setCurrentNoteIndex(noteIndex);
    playChimeNote(currentNote.freq, durationMs);

    nextNoteTimeoutRef.current = window.setTimeout(() => {
      const nextIndex = (noteIndex + 1) % MELODY.length;
      playSequence(nextIndex);
    }, durationMs + 35); // slice of silence between notes
  };

  const toggleSound = () => {
    if (isPlaying) {
      playStateRef.current = false;
      setIsPlaying(false);
      stopMelody();
    } else {
      // Lazy init AudioContext
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      playStateRef.current = true;
      setIsPlaying(true);
      playSequence(0);
    }
  };

  useEffect(() => {
    if (autoPlayTrigger && !playStateRef.current) {
      // Lazy init AudioContext
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      playStateRef.current = true;
      setIsPlaying(true);
      playSequence(0);
    }
  }, [autoPlayTrigger]);

  useEffect(() => {
    return () => {
      playStateRef.current = false;
      stopMelody();
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-3">
      {/* Current Playing Note visual Indicator */}
      {isPlaying && currentNoteIndex !== null && (
        <div className="hidden sm:flex items-center gap-1.5 bg-pink-100/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-pink-200/50 glow-princess text-[11px] font-mono font-medium text-pink-600 animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
          <span>Note: {MELODY[currentNoteIndex].pitch}</span>
        </div>
      )}

      <button
        id="bg_music_button"
        onClick={toggleSound}
        className={`flex items-center justify-center p-3 rounded-full border shadow-md backdrop-blur-sm transition-all duration-500 ${
          isPlaying
            ? "bg-pink-500/90 hover:bg-pink-600 text-white border-pink-400 glow-princess-lg rotate-12 scale-110"
            : "bg-white/90 hover:bg-rose-50 text-pink-600 border-rose-100 hover:scale-105"
        }`}
        title={isPlaying ? "Mute Music Box" : "Play Starry Music Box"}
      >
        <div className="relative">
          {isPlaying ? (
            <Volume2 className="w-5 h-5 animate-bounce" />
          ) : (
            <VolumeX className="w-5 h-5 text-rose-400" />
          )}

          {/* Record Rotate styling */}
          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-600"></span>
            </span>
          )}
        </div>
      </button>
    </div>
  );
}
