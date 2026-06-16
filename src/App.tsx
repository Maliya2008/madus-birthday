/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, FormEvent, MouseEvent } from "react";
import {
  Sparkles,
  Gift,
  Heart,
  Calendar,
  Hourglass,
  Music,
  Plus,
  Trash2,
  Maximize2,
  X,
  Volume2,
  VolumeX,
  RotateCw,
  Send,
  PartyPopper,
  Sparkle,
  Camera,
  Layers,
  HeartCrack
} from "lucide-react";
import AudioPlayer from "./components/AudioPlayer";
import FloatingElements from "./components/FloatingElements";

// Import real photos of the birthday girl to ensure proper Vite compilation in production
import photo1 from "./assets/images/birthday_girl_portrait_1_1781610768755.jpg";
import photo2 from "./assets/images/birthday_girl_portrait_2_1781610787258.jpg";
import photo3 from "./assets/images/birthday_girl_portrait_3_1781610803171.jpg";

// Define photos with custom metadata
interface PolaroidPhoto {
  id: string;
  url: string;
  fallbackUrl?: string;
  title: string;
  date: string;
  caption: string;
  description: string;
  hue: string;
  rotation: number;
}

// Preset photo arrays from generated images
const GENERATED_PHOTOS: PolaroidPhoto[] = [
  {
    id: "photo-1",
    url: "https://lh3.googleusercontent.com/d/1ZbwLbOzTu0oKHb79nQCqWcB57uWJ8MSC",
    fallbackUrl: photo1,
    title: "Sweet Princess Madu",
    date: "June 20, 2026",
    caption: "Our Sweet Sunbeam Madu 🌸",
    description: "May your day be as dazzling and sweet as a field of blooming fresh roses. Let your lovely smiles lead the way!",
    hue: "from-rose-100 to-pink-200",
    rotation: -4,
  },
  {
    id: "photo-2",
    url: "https://lh3.googleusercontent.com/d/1xYvM_g1tZXvub9nzYmJlMYxvoXSewHUu",
    fallbackUrl: photo2,
    title: "Dreamy Sakura Smile",
    date: "June 20, 2026",
    caption: "Blossoming Cherry Smiles 🍧",
    description: "Every sweet chuckle of yours brings magic into this world, turning ordinary moments into sparkling memories of pink cherry blossom rain.",
    hue: "from-pink-100 to-rose-200",
    rotation: 3,
  },
  {
    id: "photo-3",
    url: "https://lh3.googleusercontent.com/d/1PFOqQ6IIhQ-DTrMF3Uoxsc16vZiS-SyV",
    fallbackUrl: photo3,
    title: "Lovely Birthday Cupcake",
    date: "June 20, 2026",
    caption: "Wishes Under The Fairylights 🧁",
    description: "A single sweet candle, a warm fuzzy heart, and dreams waiting to unfold. The universe holds wonderful plans just for you.",
    hue: "from-rose-50 to-pink-100",
    rotation: -2,
  },
];

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  dx: number;
  dy: number;
  opacity: number;
}

export default function App() {
  // Configs
  const [targetDate] = useState<Date>(new Date("2026-06-20T00:00:00"));
  const [girlName, setGirlName] = useState<string>("Madu");
  const [giftTitle, setGiftTitle] = useState<string>("Madu");
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  // Dynamic countdown states
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false,
  });

  // Sparkle Gun particles
  const [customSparkles, setCustomSparkles] = useState<SparkleParticle[]>([]);
  const sparkleIdCounter = useRef<number>(0);

  // Calculate remaining time
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        setIsUnlocked(true); // Auto-unlock on the exact target date
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds, isOver: false });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  // Sparkles animation loop
  useEffect(() => {
    if (customSparkles.length === 0) return;

    const frame = requestAnimationFrame(() => {
      setCustomSparkles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.dx,
            y: p.y + p.dy,
            dy: p.dy + 0.1, // faint gravity
            opacity: p.opacity - 0.02,
          }))
          .filter((p) => p.opacity > 0)
      );
    });

    return () => cancelAnimationFrame(frame);
  }, [customSparkles]);

  // Spawn custom sparkles at mouse position or screen tap
  const spawnSparkles = (e: MouseEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - bounds.left;
    const clickY = e.clientY - bounds.top;

    const colors = ["#ff4d8d", "#ff758f", "#ff85a1", "#ffb3c6", "#ffd43b", "#eebefa", "#ffffff"];
    const sparklesToCreate = 12;
    const newParticles: SparkleParticle[] = [];

    for (let i = 0; i < sparklesToCreate; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1.5;
      newParticles.push({
        id: sparkleIdCounter.current++,
        x: clickX,
        y: clickY,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 12 + 6,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed - 1, // slight upward velocity boost
        opacity: 1,
      });
    }

    setCustomSparkles((prev) => [...prev, ...newParticles].slice(-100)); // cap max particles
  };

  const handleOpenGift = () => {
    setIsOpened(true);
    // Create extra magical starry explosion
    const boomParticles: SparkleParticle[] = [];
    const colors = ["#ff0054", "#ff4d6d", "#ff758f", "#ff85a1", "#ffd43b", "#ffffff", "#c084fc"];
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      boomParticles.push({
        id: sparkleIdCounter.current++,
        x: window.innerWidth / 2,
        y: window.innerHeight / 2 - 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 20 + 8,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed - 3,
        opacity: 1,
      });
    }
    setCustomSparkles((prev) => [...prev, ...boomParticles]);
  };

  return (
    <div
      onClick={spawnSparkles}
      className="min-h-screen pink-gradient-mesh relative flex flex-col items-center justify-between text-[#85144b] font-sans pb-12 overflow-x-hidden cursor-default select-none"
    >
      {/* Background Floating Elements & Music Box */}
      <FloatingElements />
      <AudioPlayer />

      {/* Dynamic Sparkle Gun Overlay Renderer */}
      <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
        {customSparkles.map((p) => (
          <div
            key={p.id}
            className="absolute flex items-center justify-center font-sans"
            style={{
              left: p.x,
              top: p.y,
              transform: "translate(-50%, -50%)",
              opacity: p.opacity,
              color: p.color,
              fontSize: `${p.size}px`,
            }}
          >
            ✦
          </div>
        ))}
      </div>

      {/* Decorative Upper Fairy lights */}
      <div className="w-full flex justify-around py-2 bg-gradient-to-b from-pink-200/40 to-transparent absolute top-0 left-0 right-0 z-30 overflow-hidden pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className={`w-3.5 h-3.5 rounded-full shadow-lg ${
              i % 3 === 0
                ? "bg-pink-400 animate-pulse active"
                : i % 3 === 1
                ? "bg-rose-300 animate-bounce"
                : "bg-amber-300 animate-pulse"
            }`}
            style={{
              animationDelay: `${i * 0.15}s`,
              transform: `translateY(${Math.sin(i) * 5}px)`,
            }}
          />
        ))}
      </div>

      {/* Header Panel */}
      <header className="w-full max-w-5xl px-6 pt-16 text-center z-20 flex flex-col items-center">
        {/* Bypass Mode Heart Widget */}
        <div className="mb-4">
          <button
            id="override_countdown_btn"
            onClick={() => setIsUnlocked(!isUnlocked)}
            className={`flex items-center gap-2.5 px-4.5 py-2 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all duration-500 shadow-md transform hover:scale-105 ${
              isUnlocked
                ? "bg-pink-100 text-pink-700 border-pink-300/60 glow-princess"
                : "bg-white/95 text-rose-500 border-rose-100 hover:bg-rose-50"
            }`}
          >
            <Sparkles className="w-4 h-4 text-pink-500 animate-spin" />
            <span>
              {isUnlocked
                ? "🎂 Countdown Bypassed: Gift is Unlocked! ✦"
                : "✨ Bypass Countdown (Click to Open Gift Instantly!)"}
            </span>
          </button>
        </div>

        {/* Personalized Girl Name (Decorative Custom Pill) */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 backdrop-blur-md border border-pink-200 mb-6 transition-all duration-300 shadow-sm mt-4">
          <span className="text-[11px] font-bold uppercase tracking-widest text-pink-500 font-sans">
            Birthday Princess:
          </span>
          <span className="text-xs font-black text-pink-700 font-sans tracking-wide">
            Madu 👑
          </span>
        </div>

        {/* Dynamic Header */}
        <h1 className="text-4xl sm:text-6.5xl font-extrabold tracking-tight mb-4 drop-shadow-sm font-serif leading-tight">
          Counting Down to <br />
          <span className="text-pink-gradient font-cursive text-5xl sm:text-8xl block mt-1">
            {girlName}'s Magic Day!
          </span>
        </h1>

        <p className="text-sm sm:text-lg opacity-85 uppercase tracking-[0.25em] font-sans font-semibold text-rose-500/90 flex items-center justify-center gap-2">
          <Calendar className="w-4.5 h-4.5 animate-bounce" />
          June 20, 2026
        </p>

        {/* Progress Bar To June 20 */}
        <div className="w-full max-w-md mt-6 bg-pink-100/50 backdrop-blur-sm rounded-full p-1 border border-pink-200/40">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 transition-all duration-1000 glow-princess"
            style={{ width: isUnlocked ? "100%" : "78%" }}
          />
          <div className="flex justify-between px-2 mt-1.5 text-[10px] font-mono font-medium text-pink-600">
            <span>Our Sweety Journeys</span>
            <span>{isUnlocked ? "HAPPY BIRTHDAY DAY!" : "78% Magic Loaded..."}</span>
          </div>
        </div>
      </header>

      {/* Main interactive segment */}
      <main className="w-full max-w-6xl px-4 py-8 z-20 flex flex-col items-center">
        {/* Countdown Grid (Show only when not opened or if bypassed but we want a status view) */}
        {!isOpened && (
          <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-2xl w-full mb-12 sm:mb-16 text-center select-none">
            {/* Days block */}
            <div className="flex flex-col items-center justify-center bg-white/85 backdrop-blur-lg px-2 py-4 sm:p-6 rounded-3xl border border-pink-200/60 shadow-md group hover:border-pink-400 transition-all duration-300 hover:-translate-y-1">
              <span className="text-3xl sm:text-5xl font-black font-sans text-pink-600 tracking-tight">
                {timeLeft.days}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider font-bold opacity-75 mt-1.5 text-rose-400">
                Days
              </span>
            </div>

            {/* Hours block */}
            <div className="flex flex-col items-center justify-center bg-white/85 backdrop-blur-lg px-2 py-4 sm:p-6 rounded-3xl border border-pink-200/60 shadow-md hover:border-pink-400 transition-all duration-300 hover:-translate-y-1">
              <span className="text-3xl sm:text-5xl font-black font-sans text-pink-600 tracking-tight">
                {timeLeft.hours}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider font-bold opacity-75 mt-1.5 text-rose-400">
                Hours
              </span>
            </div>

            {/* Minutes block */}
            <div className="flex flex-col items-center justify-center bg-white/85 backdrop-blur-lg px-2 py-4 sm:p-6 rounded-3xl border border-pink-200/60 shadow-md hover:border-pink-400 transition-all duration-300 hover:-translate-y-1">
              <span className="text-3xl sm:text-5xl font-black font-sans text-pink-600 tracking-tight">
                {timeLeft.minutes}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider font-bold opacity-75 mt-1.5 text-rose-400">
                Mins
              </span>
            </div>

            {/* Seconds block */}
            <div className="flex flex-col items-center justify-center bg-white/85 backdrop-blur-lg px-2 py-4 sm:p-6 rounded-3xl border border-pink-200/60 shadow-md hover:border-pink-400 transition-all duration-300 hover:-translate-y-1">
              <span className="text-3xl sm:text-5xl font-black font-sans text-pink-500 tracking-tight animate-pulse">
                {timeLeft.seconds}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider font-bold opacity-75 mt-1.5 text-rose-400">
                Secs
              </span>
            </div>
          </div>
        )}

        {/* Central interactive gift showcase wrapper */}
        <div className="w-full flex flex-col items-center justify-center min-h-[300px]">
          {!isUnlocked ? (
            /* locked screen hint card */
            <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 max-w-md text-center border border-pink-200 shadow-xl glow-princess animate-pulse">
              <div className="mx-auto bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Hourglass className="w-8 h-8 text-rose-500 animate-spin" />
              </div>
              <h3 className="text-xl font-bold text-pink-700 font-serif mb-2">The Gift is Under Magical Seal!</h3>
              <p className="text-sm text-pink-600/90 leading-relaxed">
                The magical birthday surprise is locked until June 20, 2026. Please click the bypass toggle at the top to unlock it instantly and preview the magnificent photo album presentation right away!
              </p>
            </div>
          ) : !isOpened ? (
            /* Unlocked: Ready to Open Gift Box */
            <div className="flex flex-col items-center justify-center">
              {/* Pulsing floating gift text directive */}
              <div className="mb-6 text-center animate-bounce">
                <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold text-xs tracking-widest uppercase px-5 py-2.5 rounded-full shadow-lg border border-pink-400/30 flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-200 animate-spin" />
                  TOUCH THE GIFT TO UNLEASH MAGIC!
                </span>
              </div>

              {/* CSS Gift Box */}
              <div
                id="interactive_gift_box"
                onClick={handleOpenGift}
                className="relative cursor-pointer transform hover:scale-110 active:scale-95 transition-all duration-500 group"
                title="Tap to Open This Beautiful Box!"
              >
                {/* Back glowing particle effect */}
                <div className="absolute -inset-10 bg-pink-400 rounded-full blur-3xl opacity-35 group-hover:opacity-60 animate-pulse transition-opacity duration-700" />

                {/* Sparkling SVG Box design */}
                <svg
                  width="240"
                  height="240"
                  viewBox="0 0 200 200"
                  className="relative drop-shadow-[0_15px_30px_rgba(255,105,180,0.4)] animate-bounce"
                  style={{ animationDuration: "2.5s" }}
                >
                  {/* Outer glow ring wrapper */}
                  <circle cx="100" cy="130" r="75" fill="none" stroke="hotpink" strokeWidth="1" strokeDasharray="4,4" className="animate-spin" style={{ animationDuration: "12s" }} />
                  
                  {/* Box shadow base */}
                  <ellipse cx="100" cy="180" rx="60" ry="10" fill="rgba(255,105,180,0.15)" />

                  {/* Box Under Body */}
                  <rect x="40" y="85" width="120" height="90" rx="12" fill="#ff758f" />
                  {/* Main Box highlight/texture strip */}
                  <rect x="45" y="90" width="110" height="80" rx="8" fill="#ff85a1" />

                  {/* Luxury Ribbon Yellow Vertical strip */}
                  <rect x="90" y="85" width="20" height="90" fill="#ffd43b" />
                  
                  {/* Box Top Lid */}
                  <rect x="34" y="70" width="132" height="22" rx="6" fill="#ff4d6d" />
                  
                  {/* Ribbon Horizontal Strip (Yellow) on lid */}
                  <rect x="90" y="70" width="20" height="22" fill="#ffd43b" />

                  {/* Gorgeous Butterfly Ribbon bow loops */}
                  {/* Left bow loop */}
                  <path d="M100 70 C70 30 40 40 70 70" fill="none" stroke="#ff0054" strokeWidth="9" strokeLinecap="round" />
                  <path d="M100 70 C70 30 40 40 70 70" fill="none" stroke="#ffd43b" strokeWidth="4" strokeLinecap="round" />
                  {/* Right bow loop */}
                  <path d="M100 70 C130 30 160 40 130 70" fill="none" stroke="#ff0054" strokeWidth="9" strokeLinecap="round" />
                  <path d="M100 70 C130 30 160 40 130 70" fill="none" stroke="#ffd43b" strokeWidth="4" strokeLinecap="round" />

                  {/* Ribbon centerpiece tie heart */}
                  <path d="M100 74 C96 70 94 74 100 80 C106 74 104 70 100 74 Z" fill="#ff0054" />

                  {/* Floating sparkly cute symbols inside box trigger */}
                  <text x="50" y="130" fill="white" fontSize="11" opacity="0.8" className="font-sans font-bold">Touch</text>
                  <text x="110" y="130" fill="white" fontSize="11" opacity="0.8" className="font-sans font-bold">Me 💖</text>
                </svg>

                {/* Fancy instructions below */}
                <div className="text-center mt-4">
                  <p className="text-pink-600 font-bold font-serif text-lg tracking-wide group-hover:text-pink-800 transition-colors">
                    Gift for Sweet {girlName}
                  </p>
                  <p className="text-[11px] text-pink-400 uppercase tracking-widest mt-1">
                    ✦ Wrapped in Warm fairy wishes ✦
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Open Showcase Stage! Photos show in a VERY beautiful scrapbook style */
            <div className="w-full animate-fadeIn flex flex-col items-center">
              {/* Opened Header Celebration Card */}
              <div className="text-center mb-10 bg-white/95 backdrop-blur-md px-8 py-6 rounded-3xl border border-pink-200/50 shadow-lg max-w-2xl glow-princess relative">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-pink-500 to-rose-500 text-white p-3 rounded-full shadow-lg animate-bounce">
                  <PartyPopper className="w-6 h-6" />
                </div>
                <h2 className="text-2xl sm:text-4xl font-black font-serif text-pink-600 mt-2 mb-2">
                  ✨ Happy Birthday, {girlName}! ✨
                </h2>
                <p className="text-xs sm:text-sm font-sans tracking-widest uppercase font-semibold text-rose-500/80 mb-3">
                  The Magical Treasure Vault has Opened!
                </p>
                <p className="text-[#a13b6d] text-sm leading-relaxed">
                  Welcome to your sweet birthday scrapbook! Your beautiful, radiant photos are safely unlocked here. Tap any polaroid frame to unpack custom birthday stories, warm blessings, and celestial magic!
                </p>

                {/* Trigger spark elements */}
                <div className="flex justify-center gap-1.5 mt-4 text-amber-400">
                  <Sparkle className="w-4 h-4 animate-spin" />
                  <Sparkle className="w-4 h-4 scale-75 animate-ping" />
                  <Sparkle className="w-4 h-4 animate-spin" />
                </div>
              </div>

              {/* Memory Showcase Grid of Polaroids */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mb-16">
                {GENERATED_PHOTOS.map((photo, index) => (
                  <div
                    key={photo.id}
                    onClick={() => setActivePhoto(photo)}
                    style={{ transform: `rotate(${photo.rotation}deg)` }}
                    className="bg-white p-4.5 pb-6 shadow-[0_15px_35px_rgba(255,105,180,0.15)] rounded-sm border border-pink-100 hover:rotate-0 hover:scale-105 hover:shadow-[0_20px_45px_rgba(255,105,180,0.25)] transition-all duration-500 cursor-pointer group flex flex-col relative"
                  >
                    {/* Cute transparent sticker on top of polaroid */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-pink-100/90 text-pink-500 text-xs px-3.5 py-1 rounded-full border border-pink-200 shadow-sm z-10 font-sans font-bold group-hover:scale-110 transition-transform">
                      {index === 0 ? "✨ Sweet Princess" : index === 1 ? "🌸 Angel smiles" : "🧁 Wish Candle"}
                    </div>

                    {/* Image Area container with nice inner border */}
                    <div className="aspect-[3/4] rounded-lg overflow-hidden relative border border-pink-50/60 bg-pink-50/20">
                      <img
                        src={photo.url}
                        alt={photo.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          if (photo.fallbackUrl) {
                            (e.target as HTMLImageElement).src = photo.fallbackUrl;
                          }
                        }}
                      />
                      {/* Romantic soft overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-pink-900/10 via-transparent to-transparent opacity-40 group-hover:opacity-0 transition-opacity" />
                    </div>

                    {/* Polaroid Bottom Captions with handwritten fonts */}
                    <div className="pt-4 text-center">
                      <h4 className="text-pink-600 font-bold font-cursive text-2.5xl leading-none">
                        {photo.caption}
                      </h4>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-rose-400 mt-2">
                        {photo.date}
                      </p>
                      
                      <div className="mt-3 flex items-center justify-center text-[11px] font-mono font-medium text-pink-500/80 bg-rose-50 rounded-lg py-1 px-2.5 opacity-90">
                        <Maximize2 className="w-3 h-3 mr-1" />
                        <span>Tap to unpack Magic</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>


              {/* Extra Sparkle Fun buttons for playful interactions */}
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => {
                    // Spawn huge wave of sparkles
                    const waveHeight = window.innerHeight / 2;
                    const waveWidth = window.innerWidth / 2;
                    const randomSparks: SparkleParticle[] = Array.from({ length: 30 }).map((_, i) => {
                      const angle = Math.random() * Math.PI * 2;
                      const speed = Math.random() * 6 + 2;
                      return {
                        id: sparkleIdCounter.current++,
                        x: waveWidth + (Math.random() * 200 - 100),
                        y: waveHeight + (Math.random() * 200 - 100),
                        color: ["#ff0054", "#ff4d6d", "#ff758f", "#ff85a1", "#ffd43b"][Math.floor(Math.random() * 5)],
                        size: Math.random() * 15 + 8,
                        dx: Math.cos(angle) * speed,
                        dy: Math.sin(angle) * speed - 1,
                        opacity: 1,
                      };
                    });
                    setCustomSparkles((prev) => [...prev, ...randomSparks]);
                  }}
                  className="bg-white/95 hover:bg-pink-50 text-pink-600 font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full border border-pink-200 shadow-md transition-all flex items-center gap-2"
                >
                  <Sparkle className="w-4 h-4 text-pink-400 animate-spin" />
                  Spawn Sparkle Rain!
                </button>

                <button
                  onClick={() => {
                    setIsOpened(false);
                    setActivePhoto(null);
                  }}
                  className="bg-zinc-800 hover:bg-zinc-900 text-zinc-100 font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full shadow-md transition-all flex items-center gap-2"
                >
                  <RotateCw className="w-4 h-4 animate-spin" />
                  Close Box & Reload
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Decorative Footer */}
      <footer className="w-full max-w-4xl text-center px-6 mt-12 z-20">
        <p className="text-xs uppercase tracking-[0.4em] text-rose-500 font-bold opacity-80 mb-3">
          ✦ Touch any spot on the screen to sprinkle pink magic sparkles! ✦
        </p>
        <div className="flex justify-center gap-7 text-pink-300/80">
          <span className="text-xl hover:scale-130 transition-transform cursor-pointer">✦</span>
          <span className="text-xl hover:scale-130 transition-transform cursor-pointer">💖</span>
          <span className="text-xl hover:scale-130 transition-transform cursor-pointer">✦</span>
        </div>
        <p className="text-[10px] text-pink-400/90 font-mono mt-4">
          Dedicated to {girlName} • June 20, 2026 • Made with pure Love & Starry music chimes
        </p>
      </footer>

      {/* Immersive Photo Modal view (When polaroid is clicked, unpack details) */}
      {activePhoto && (
        <div className="fixed inset-0 bg-pink-950/80 backdrop-blur-md flex items-center justify-center p-4 z-55 animate-fadeIn">
          <div className="max-w-xl w-full bg-white rounded-3xl p-6 relative border border-pink-200/50 shadow-2xl glow-princess-lg animate-scaleIn">
            
            {/* Close button with sweet visual feedback */}
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 bg-pink-100 text-pink-600 hover:bg-pink-200 p-2 rounded-full transition-transform hover:scale-110"
              title="Close story"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title / Header */}
            <div className="mb-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-pink-500 bg-pink-50 px-3 py-1 rounded-full border border-pink-100 inline-block">
                💎 Celestial Birthday Portrait
              </span>
              <h3 className="text-2.5xl font-black font-serif text-pink-700 mt-2">
                {activePhoto.title}
              </h3>
            </div>

            {/* Immersive visual wrapper */}
            <div className={`rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-tr ${activePhoto.hue} max-h-[380px] mb-4 relative shadow-inner border border-pink-100`}>
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  if (activePhoto.fallbackUrl) {
                    (e.target as HTMLImageElement).src = activePhoto.fallbackUrl;
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-pink-100 text-center font-cursive text-2xl text-pink-600">
                "{activePhoto.caption}"
              </div>
            </div>

            {/* Story descriptions and handwritten notes */}
            <div className="space-y-3 pt-1">
              <p className="text-xs text-rose-500 font-mono uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <Sparkle className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                Special Birthday Blessing for {girlName}:
              </p>
              <p className="text-sm text-[#85144b] leading-relaxed font-sans italic bg-pink-50/50 p-4 rounded-xl border border-pink-100/50">
                "{activePhoto.description}"
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-pink-100 flex justify-between items-center text-[11px] text-pink-400">
              <span>Portrait ID: {activePhoto.id}</span>
              <span>Celestial date: {activePhoto.date}</span>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}
