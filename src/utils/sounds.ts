// Using simple beep sounds generated via data URIs to avoid external dependencies failing
// In a real app, you would use actual mp3/wav files

export const KEYPRESS_SOUND = "sound1.wav"; // Placeholder, will use a real short beep URL in component if this fails, or browser synth.

// Actually, let's use a browser oscillator for reliability without assets, 
// but since the user asked for sound effects, I'll implement a helper that uses the Web Audio API
// to generate pleasant typewriter sounds procedurally.

class SoundEngine {
  private ctx: AudioContext | null = null;

  constructor() {
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API not supported");
    }
  }

  playKeypress() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Randomize pitch slightly for realism
    osc.frequency.setValueAtTime(600 + Math.random() * 200, this.ctx.currentTime);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  playError() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }
  
  playSuccess() {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
  
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1760, this.ctx.currentTime + 0.1);
      
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);
  
      osc.connect(gain);
      gain.connect(this.ctx.destination);
  
      osc.start();
      osc.stop(this.ctx.currentTime + 0.4);
  }
  
  resume() {
      if (this.ctx?.state === 'suspended') {
          this.ctx.resume();
      }
  }
}

export const soundEngine = new SoundEngine();
