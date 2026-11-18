/*
 * A soft paper slide as the letter leaves the envelope, made in the browser from noise
 * (no file, nothing to license). Kept quiet on purpose: it sits under the music, it does
 * not announce itself. Timed to .env-letter in globals.css (starts at 1.1 s, 1.1 s long).
 * Call it from the tap that opens the envelope, so the browser lets it play.
 */

// Loudness. 0.12 gives about -32 dB RMS, some 17 dB under the music (-15 dB):
// heard, never startling. Measured offline; raise or lower in small steps.
const PEAK = 0.12
const START = 1.0
const LENGTH = 1.3

/** Builds the sound on any audio context, so it can also be rendered offline to measure. */
export function schedulePaperSound(ctx: BaseAudioContext, at: number) {
  const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * LENGTH), ctx.sampleRate)
  const samples = noise.getChannelData(0)
  // Brown-ish noise (each sample leans on the last): softer and warmer than white noise.
  let last = 0
  for (let i = 0; i < samples.length; i++) {
    last = (last + 0.08 * (Math.random() * 2 - 1)) / 1.08
    samples[i] = last * 3.5
  }

  const source = ctx.createBufferSource()
  source.buffer = noise

  // Paper rasp lives around 1.5–3 kHz; the slide brightens a little as it speeds up.
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.Q.value = 0.6
  band.frequency.setValueAtTime(1400, at + START)
  band.frequency.linearRampToValueAtTime(2400, at + START + LENGTH * 0.7)
  // Take the hiss off the top so it never sounds like static.
  const soft = ctx.createBiquadFilter()
  soft.type = 'lowpass'
  soft.frequency.value = 4500

  // Swell in, hold, ease out: no sharp edges.
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0, at + START)
  gain.gain.linearRampToValueAtTime(PEAK, at + START + 0.35)
  gain.gain.setValueAtTime(PEAK, at + START + 0.8)
  gain.gain.linearRampToValueAtTime(0, at + START + LENGTH)

  source.connect(band).connect(soft).connect(gain).connect(ctx.destination)
  source.start(at + START)
}

export function playPaperSound() {
  if (typeof window === 'undefined' || !window.AudioContext) return
  const ctx = new AudioContext()
  void ctx.resume()
  schedulePaperSound(ctx, ctx.currentTime + 0.02)
  window.setTimeout(() => void ctx.close(), (START + LENGTH + 0.5) * 1000)
}
