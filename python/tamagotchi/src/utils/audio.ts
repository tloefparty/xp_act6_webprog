/**
 * Synthesizes 8-bit retro sound effects using standard Web Audio API
 */
class RetroAudioEngine {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Play a simple frequency note
  private playTone(freq: number, type: OscillatorType, duration: number, gainValue = 0.1, delay = 0) {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

      gain.gain.setValueAtTime(gainValue, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch {
      // Audio autoplay restrictions or errors silently handled
    }
  }

  // Sound: Button tap / retro tick
  public click() {
    this.playTone(880, 'triangle', 0.04, 0.05);
  }

  // Sound: Tamagotchi feed (nom nom)
  public feed() {
    if (!this.enabled) return;
    this.playTone(320, 'square', 0.08, 0.08, 0);
    this.playTone(440, 'square', 0.08, 0.08, 0.09);
    this.playTone(587, 'square', 0.12, 0.08, 0.18);
  }

  // Sound: Tamagotchi play (cheerful arpeggio)
  public play() {
    if (!this.enabled) return;
    this.playTone(523.25, 'square', 0.06, 0.07, 0);
    this.playTone(659.25, 'square', 0.06, 0.07, 0.07);
    this.playTone(783.99, 'square', 0.06, 0.07, 0.14);
    this.playTone(1046.5, 'square', 0.14, 0.08, 0.21);
  }

  // Sound: Tamagotchi sleep / snooze
  public sleep() {
    if (!this.enabled) return;
    this.playTone(440, 'sine', 0.18, 0.06, 0);
    this.playTone(392, 'sine', 0.22, 0.06, 0.15);
    this.playTone(329.63, 'sine', 0.35, 0.05, 0.32);
  }

  // Sound: Cat meow / pet purr chirp
  public meow() {
    if (!this.enabled) return;
    this.playTone(659.25, 'triangle', 0.08, 0.08, 0);
    this.playTone(880, 'triangle', 0.15, 0.09, 0.07);
    this.playTone(783.99, 'triangle', 0.12, 0.07, 0.2);
  }

  // Sound: Theme toggle / mode cycle switch
  public themeSwitch() {
    this.playTone(600, 'square', 0.05, 0.05, 0);
    this.playTone(750, 'square', 0.06, 0.05, 0.05);
  }

  // Sound: Notification / Success
  public success() {
    this.playTone(587.33, 'triangle', 0.08, 0.08, 0);
    this.playTone(880, 'triangle', 0.18, 0.08, 0.09);
  }
}

export const soundEffects = new RetroAudioEngine();
