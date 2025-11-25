import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-traffic-signal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './traffic-signal.html',
  styleUrl: './traffic-signal.scss',
})
export class TrafficSignal {
  @Input() currentColor: string = 'red';
  @Input() countdown: number = 0;
  @Input() isAuto: boolean = false;
}
