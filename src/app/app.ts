import { Component } from '@angular/core';
import { TrafficSignal } from './traffic-signal/traffic-signal';
import { TrafficController } from './traffic-controller/traffic-controller';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TrafficSignal, TrafficController],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  activeColor: string = 'red';

  updateColor(newColor: string) {
    this.activeColor = newColor;
  }

  countdown = 10;

  updateCountdown(value: number) {
    this.countdown = value;
  }

  isAuto = false;

  updateMode(value: boolean) {
    this.isAuto = value;
  }
}
