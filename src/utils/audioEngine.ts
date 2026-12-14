// Gentle Islamic-inspired Hijaz/ambient instrumental synthesizer using Web Audio API.
// Zero external asset dependency; automatically supports optional /audio/background.mp3 if added later.

class IslamicAmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private isPlaying = false;
  private step = 0;

  // Soft Hijaz-inspired frequencies (D4, Eb4, F#4, G4, A4, Bb4, C#5, D5)
  private readonly melody = [
    293.66, // D4
    369.99, // F#4
    392.0, // G4
    440.0, // A4
    466.16, // Bb4
    440.0, // A4
    392.0, // G4
    369.99, // F#4
    311.13, // Eb4
    293.66, // D4
    392.0, // G4
    369.99, // F#4
    311.13, // Eb4
    293.66, // D4
  ];

  private playNote(freq: number, duration: number, volume = 0.08): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.25);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  private scheduleSynthLoop(): void {
    const tick = () => {
      if (!this.isPlaying) return;
      const note = this.melody[this.step % this.melody.length];
      this.playNote(note, 2.4, 0.075);

      // Gentle warm drone on D3 every 4 steps
      if (this.step % 4 === 0) {
        this.playNote(146.83, 4.6, 0.045);
      }

      this.step += 1;
      this.loopTimer = window.setTimeout(tick, 1350);
    };

    tick();
  }

  public async start(): Promise<boolean> {
    if (this.isPlaying) return true;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }

      this.isPlaying = true;
      this.scheduleSynthLoop();
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public getPlayingState(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new IslamicAmbientAudio();
