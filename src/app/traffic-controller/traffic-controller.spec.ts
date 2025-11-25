import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrafficController } from './traffic-controller';

describe('TrafficController', () => {
  let component: TrafficController;
  let fixture: ComponentFixture<TrafficController>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrafficController]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrafficController);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
