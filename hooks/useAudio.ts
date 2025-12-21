'use client'

import { useRef, useEffect, useCallback } from 'react'

interface UseAudioOptions {
  volume?: number
  loop?: boolean
}

export function useAudio(src: string, options: UseAudioOptions = {}) {
  const { volume = 0.7, loop = true } = options
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio(src)
    audioRef.current.loop = loop
    audioRef.current.volume = 0 // Start at 0 for fade in

    return () => {
      // Cleanup
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current)
      }
    }
  }, [src, loop])

  const fadeIn = useCallback((duration: number = 1000) => {
    if (!audioRef.current) return

    const audio = audioRef.current
    audio.volume = 0
    
    // Play the audio
    audio.play().catch(err => {
      console.log('Audio play failed:', err)
    })

    // Clear any existing fade
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current)
    }

    const steps = 20
    const stepTime = duration / steps
    const volumeStep = volume / steps
    let currentStep = 0

    fadeIntervalRef.current = setInterval(() => {
      currentStep++
      if (audioRef.current) {
        audioRef.current.volume = Math.min(volumeStep * currentStep, volume)
      }
      
      if (currentStep >= steps) {
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current)
        }
      }
    }, stepTime)
  }, [volume])

  const fadeOut = useCallback((duration: number = 1000) => {
    if (!audioRef.current) return

    // Clear any existing fade
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current)
    }

    const audio = audioRef.current
    const startVolume = audio.volume
    const steps = 20
    const stepTime = duration / steps
    const volumeStep = startVolume / steps
    let currentStep = 0

    fadeIntervalRef.current = setInterval(() => {
      currentStep++
      if (audioRef.current) {
        audioRef.current.volume = Math.max(startVolume - (volumeStep * currentStep), 0)
      }
      
      if (currentStep >= steps) {
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current)
        }
        if (audioRef.current) {
          audioRef.current.pause()
          audioRef.current.currentTime = 0
        }
      }
    }, stepTime)
  }, [])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current.volume = 0
    }
  }, [])

  return { fadeIn, fadeOut, stop }
}