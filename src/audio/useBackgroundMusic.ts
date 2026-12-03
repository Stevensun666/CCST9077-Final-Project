import { useCallback, useEffect, useRef, useState } from 'react';
import musicUrl from '../assets/audio/cornfield-chase.mp3';

export function useBackgroundMusic(muted: boolean, active: boolean) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [volume, setVolume] = useState(0.3);
  const [status, setStatus] = useState<'ready' | 'playing' | 'blocked' | 'error'>('ready');
  const wantsPlay = useRef(false);

  useEffect(() => {
    const audio = new Audio(musicUrl);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0.3;
    audioRef.current = audio;
    const onPlaying = () => setStatus('playing');
    const onError = () => setStatus('error');
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('error', onError);
    return () => {
      audio.pause();
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('error', onError);
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, []);

  const start = useCallback(() => {
    wantsPlay.current = true;
    const audio = audioRef.current;
    if (!audio || document.hidden) return;
    // Called synchronously from Start / Continue / unmute, inside the user gesture.
    void audio.play().catch((error: DOMException) => {
      if (error.name !== 'AbortError') setStatus(error.name === 'NotAllowedError' ? 'blocked' : 'error');
    });
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
      audioRef.current.volume = volume;
    }
  }, [muted, volume]);

  useEffect(() => {
    wantsPlay.current = active;
    if (!active) audioRef.current?.pause();
    const handleVisibility = () => {
      if (document.hidden) audioRef.current?.pause();
      else if (wantsPlay.current) start();
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [active, start]);

  return { start, volume, setVolume, status };
}
