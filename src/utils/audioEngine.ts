// Web Audio API Synthesizer for Arduino Buzzer, Robot Motors, and SFX
class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getMuted() {
    return this.isMuted;
  }

  // Play a pure piezo buzzer frequency note
  public playTone(freq: number, durationMs: number = 200, type: OscillatorType = 'square', gainValue: number = 0.08) {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(gainValue, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + (durationMs / 1000));

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + (durationMs / 1000));
    } catch (e) {
      console.warn("Audio synthesis error:", e);
    }
  }

  // Relay Click Sound (Mechanical click)
  public playRelayClick() {
    if (this.isMuted) return;
    this.playTone(1800, 25, 'triangle', 0.1);
    setTimeout(() => this.playTone(800, 30, 'sine', 0.08), 20);
  }

  // Collision Impact Metal Clank
  public playMetalHit() {
    if (this.isMuted) return;
    this.playTone(320, 80, 'sawtooth', 0.12);
    this.playTone(120, 150, 'square', 0.1);
  }

  // Flamethrower Noise / Whoosh
  public playFlameWhoosh() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      
      const bufferSize = this.ctx.sampleRate * 0.4;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.15));
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, this.ctx.currentTime);
      filter.frequency.linearRampToValueAtTime(150, this.ctx.currentTime + 0.4);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      whiteNoise.start();
    } catch (e) {
      this.playTone(150, 300, 'sawtooth', 0.1);
    }
  }

  // Kick Ball Whoosh
  public playKick() {
    if (this.isMuted) return;
    this.playTone(280, 100, 'sine', 0.15);
    setTimeout(() => this.playTone(90, 120, 'triangle', 0.12), 40);
  }

  // Victory Fanfare
  public playFanfare() {
    if (this.isMuted) return;
    const notes = [
      { f: 523.25, d: 150 }, // C5
      { f: 659.25, d: 150 }, // E5
      { f: 783.99, d: 150 }, // G5
      { f: 1046.50, d: 450 } // C6
    ];
    notes.forEach((note, index) => {
      setTimeout(() => {
        this.playTone(note.f, note.d, 'triangle', 0.12);
      }, index * 160);
    });
  }

  // Super Mario Theme Snippet (Arduino Piezo)
  public playMario() {
    if (this.isMuted) return;
    const melody = [
      { f: 659.25, d: 120, pause: 140 }, // E5
      { f: 659.25, d: 120, pause: 140 }, // E5
      { f: 0, d: 100, pause: 120 },      // Rest
      { f: 659.25, d: 120, pause: 140 }, // E5
      { f: 0, d: 100, pause: 120 },      // Rest
      { f: 523.25, d: 120, pause: 140 }, // C5
      { f: 659.25, d: 150, pause: 180 }, // E5
      { f: 783.99, d: 240, pause: 280 }, // G5
      { f: 392.00, d: 240, pause: 280 }, // G4
    ];

    let delayAcc = 0;
    melody.forEach(item => {
      setTimeout(() => {
        if (item.f > 0) {
          this.playTone(item.f, item.d, 'square', 0.07);
        }
      }, delayAcc);
      delayAcc += item.pause;
    });
  }

  // Star Wars Imperial March Snippet
  public playStarWars() {
    if (this.isMuted) return;
    const melody = [
      { f: 440, d: 350 }, // A4
      { f: 440, d: 350 }, // A4
      { f: 440, d: 350 }, // A4
      { f: 349.23, d: 250 }, // F4
      { f: 523.25, d: 150 }, // C5
      { f: 440, d: 350 }, // A4
      { f: 349.23, d: 250 }, // F4
      { f: 523.25, d: 150 }, // C5
      { f: 440, d: 500 }  // A4
    ];

    let delayAcc = 0;
    melody.forEach(item => {
      setTimeout(() => {
        this.playTone(item.f, item.d, 'sawtooth', 0.08);
      }, delayAcc);
      delayAcc += item.d + 60;
    });
  }
}

export const audioEngine = new SoundEngine();
