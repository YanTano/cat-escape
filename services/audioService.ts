/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { useCallback, useEffect, useRef, useState } from "react";

export default function useAudio() {
  // We use refs so the audio objects persist between renders
  // without triggering unnecessary re-renders.
  const bgSource = useRef<HTMLAudioElement | null>(null);
  const fgSource = useRef<HTMLAudioElement | null>(null);
  const audioCache = useRef<Record<string, HTMLAudioElement>>({});
  const [bgPlaying, setBgPlaying] = useState(false);
  const soundEnabled = true

  useEffect(() => {
    if (bgSource.current) {
      bgSource.current.muted = !soundEnabled;
    }
    if (fgSource.current) {
      fgSource.current.muted = !soundEnabled;
    }
  }, [soundEnabled]);

  const playBackground = (path: string, volume = 0.5) => {
    // check if we are already playing the same background music
    if (bgSource.current && bgSource.current.src.endsWith(path)) {
      if (!bgPlaying && soundEnabled) {
        bgSource.current.play().catch(err => console.error("Audio playback failed:", err));
        setBgPlaying(true);
      }
      return;
    }

    // Stop and clear the existing background track
    if (bgSource.current) {
      bgSource.current.pause();
      bgSource.current = null;
    }

    const audio = new Audio(path);
    audio.loop = true;
    audio.volume = volume;
    if (soundEnabled) {
      audio.play().catch(err => console.error("Audio playback failed:", err));
    }
    bgSource.current = audio;
    setBgPlaying(true);
  };

  const playForeground = (path: string, volume = 0.5) => {
    if (soundEnabled) {
      // Retrieve from cache or create new Audio instance
      let audio = audioCache.current[path];
      if (!audio) {
        audio = new Audio(path);
        audio.preload = "auto";
        audioCache.current[path] = audio;
      }

      // Reset audio state for replay
      audio.currentTime = 0;
      audio.loop = false;
      audio.volume = volume;

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => console.error("Audio playback failed:", err));
      }
      fgSource.current = audio;
    }
  };

  const toggleBackgroundPause = useCallback(() => {
    if (!bgSource.current) return;
    bgPlaying ? bgSource.current.pause() : bgSource.current.play();
    setBgPlaying(prev => !prev);
  }, [bgPlaying]);

  const pauseBackground = useCallback(() => {
    if (bgSource.current) {
      bgSource.current.pause();
      setBgPlaying(false);
    }
  }, []);

  const resumeBackground = useCallback(() => {
    if (bgSource.current && soundEnabled) {
      bgSource.current.play().catch(err => console.error("Audio playback failed:", err));
      setBgPlaying(true);
    }
  }, [soundEnabled]);

  useEffect(() => {
    const handleVisiblityChange = function() {
      if (document.hidden) {
        pauseBackground()
      } else {
        resumeBackground();
      }
    };
    document.addEventListener("visibilitychange", handleVisiblityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisiblityChange);
    };
  },[])

  const stopAll = () => {
    bgSource.current?.pause();
    Object.values(audioCache.current).forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
    setBgPlaying(false);
  };

  const preloadCache = (paths: string[]) => {
    paths.forEach(path => {
      if (!audioCache.current[path]) {
        const audio = new Audio(path);
        audio.preload = "auto";
        audioCache.current[path] = audio;
      }
    });
  };

  const playRandomMeow = (intensity: 'treat' | 'win' = 'treat') => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const ctx = new AudioContextClass();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const style = intensity === 'win' 
        ? Math.floor(Math.random() * 2) + 3 // Triumphant meows (3 or 4)
        : Math.floor(Math.random() * 3);    // Light/playful treat meows (0, 1, or 2)

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';

      filter.type = 'bandpass';
      filter.Q.value = 3.2;

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      const pitchOffset = (Math.random() - 0.5) * 50; 
      let duration = 0.25;

      if (style === 0) {
        // High cute "Mew!"
        duration = 0.22;
        const startFreq = 680 + pitchOffset;
        const peakFreq = 1150 + pitchOffset;
        const endFreq = 850 + pitchOffset;

        osc1.frequency.setValueAtTime(startFreq, now);
        osc1.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.08);
        osc1.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

        osc2.frequency.setValueAtTime(startFreq * 2, now);
        osc2.frequency.exponentialRampToValueAtTime(peakFreq * 2, now + 0.08);
        osc2.frequency.exponentialRampToValueAtTime(endFreq * 2, now + duration);

        filter.frequency.setValueAtTime(1100, now);
        filter.frequency.linearRampToValueAtTime(2500, now + 0.1);
        filter.frequency.linearRampToValueAtTime(1300, now + duration);

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.35, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      } else if (style === 1) {
        // Playful classic "Meow~"
        duration = 0.32;
        const startFreq = 520 + pitchOffset;
        const midFreq = 980 + pitchOffset;
        const endFreq = 650 + pitchOffset;

        osc1.frequency.setValueAtTime(startFreq, now);
        osc1.frequency.linearRampToValueAtTime(midFreq, now + 0.14);
        osc1.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

        osc2.frequency.setValueAtTime(startFreq * 1.5, now);
        osc2.frequency.linearRampToValueAtTime(midFreq * 1.5, now + 0.14);
        osc2.frequency.exponentialRampToValueAtTime(endFreq * 1.5, now + duration);

        filter.frequency.setValueAtTime(850, now);
        filter.frequency.linearRampToValueAtTime(2200, now + 0.15);
        filter.frequency.linearRampToValueAtTime(1050, now + duration);

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.38, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      } else if (style === 2) {
        // Chirpy "Mrrr-mew!"
        duration = 0.28;
        const startFreq = 500 + pitchOffset;
        const mid1Freq = 880 + pitchOffset;
        const dipFreq = 780 + pitchOffset;
        const endFreq = 1100 + pitchOffset;

        osc1.frequency.setValueAtTime(startFreq, now);
        osc1.frequency.linearRampToValueAtTime(mid1Freq, now + 0.08);
        osc1.frequency.linearRampToValueAtTime(dipFreq, now + 0.15);
        osc1.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

        osc2.frequency.setValueAtTime(startFreq * 2, now);
        osc2.frequency.linearRampToValueAtTime(mid1Freq * 2, now + 0.08);
        osc2.frequency.linearRampToValueAtTime(dipFreq * 2, now + 0.15);
        osc2.frequency.exponentialRampToValueAtTime(endFreq * 2, now + duration);

        filter.frequency.setValueAtTime(950, now);
        filter.frequency.linearRampToValueAtTime(2600, now + 0.2);
        filter.frequency.linearRampToValueAtTime(1450, now + duration);

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.35, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      } else if (style === 3) {
        // Excited victory meow "Meeee-ow!!"
        duration = 0.45;
        const startFreq = 600 + pitchOffset;
        const peakFreq = 1300 + pitchOffset;
        const endFreq = 720 + pitchOffset;

        osc1.frequency.setValueAtTime(startFreq, now);
        osc1.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.22);
        osc1.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

        osc2.frequency.setValueAtTime(startFreq * 2, now);
        osc2.frequency.exponentialRampToValueAtTime(peakFreq * 2, now + 0.22);
        osc2.frequency.exponentialRampToValueAtTime(endFreq * 2, now + duration);

        filter.frequency.setValueAtTime(1200, now);
        filter.frequency.linearRampToValueAtTime(2900, now + 0.22);
        filter.frequency.linearRampToValueAtTime(950, now + duration);

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.42, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      } else {
        // Joyful purr bend meow "Prrr-mew"
        duration = 0.38;
        const startFreq = 540 + pitchOffset;
        const peakFreq = 1200 + pitchOffset;

        osc1.frequency.setValueAtTime(startFreq, now);
        osc1.frequency.linearRampToValueAtTime(peakFreq, now + 0.2);
        osc1.frequency.exponentialRampToValueAtTime(startFreq, now + duration);

        osc2.frequency.setValueAtTime(startFreq * 1.5, now);
        osc2.frequency.linearRampToValueAtTime(peakFreq * 1.5, now + 0.2);
        osc2.frequency.exponentialRampToValueAtTime(startFreq * 1.5, now + duration);

        filter.frequency.setValueAtTime(1000, now);
        filter.frequency.linearRampToValueAtTime(2400, now + 0.18);
        filter.frequency.linearRampToValueAtTime(1150, now + duration);

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.4, now + 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      }

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration);
      osc2.stop(now + duration);

      setTimeout(() => {
        ctx.close().catch(() => {});
      }, (duration + 0.1) * 1000);

    } catch (e) {
      console.error("Audio synth error:", e);
    }
  };

  const playHintSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
      setTimeout(() => {
        ctx.close().catch(() => {});
      }, 350);
    } catch (e) {
      console.error("Audio synth error:", e);
    }
  };

  return {
    playBackground,
    playForeground,
    playRandomMeow,
    playHintSound,
    stopAll,
    toggleBackgroundPause,
    preloadCache
  };
}
