import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-traffic-controller',
  imports: [CommonModule],
  templateUrl: './traffic-controller.html',
  styleUrl: './traffic-controller.scss',
})
export class TrafficController {
  @Output() colorChange = new EventEmitter<string>();
  @Output() countdownChange = new EventEmitter<number>();
  @Output() modeChange = new EventEmitter<boolean>();

  currentColor: string = 'red';
  countdown: number = 10;

  isAuto: boolean = false;
  intervalId: any;

  toggleMode() {
    this.isAuto = !this.isAuto;
    this.modeChange.emit(this.isAuto);

    if (this.isAuto) {
      this.startAutoMode();
    } else {
      clearInterval(this.intervalId);
    }
  }
  startAutoMode() {
    this.setCountdownForColor();

    this.intervalId = setInterval(() => {
      this.countdown--;

      this.countdownChange.emit(this.countdown);

      if (this.countdown === 0) {
        this.nextLight();
        this.setCountdownForColor();

        this.countdownChange.emit(this.countdown);
      }
    }, 1000);
  }

  setCountdownForColor() {
    if (this.currentColor === 'red' || this.currentColor === 'green') {
      this.countdown = 10;
    } else {
      this.countdown = 2;
    }
  }

  nextLight() {
    if (this.currentColor === 'red') {
      this.currentColor = 'yellow';
    } else if (this.currentColor === 'yellow') {
      this.currentColor = 'green';
    } else {
      this.currentColor = 'red';
    }

    this.colorChange.emit(this.currentColor);
  }
}
