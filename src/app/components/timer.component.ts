import { Component } from '@angular/core';

@Component({
  selector: 'app-timer',
  standalone: true,
  template: `
    <h2>⏱️ Timer: {{ time }} sec</h2>
    <button (click)="start()">Start</button>
    <button (click)="stop()">Stop</button>
    <button (click)="reset()">Reset</button>
  `
})
export class TimerComponent {
  time = 0;
  interval: any;

  start() {
    if (!this.interval) {
      this.interval = setInterval(() => this.time++, 1000);
    }
  }

  stop() {
    clearInterval(this.interval);
    this.interval = null;
  }

  reset() {
    this.stop();
    this.time = 0;
  }
}