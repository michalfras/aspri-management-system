import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaiterOrderCardComponent } from './waiter-order-card.component';

describe('WaiterOrderCardComponent', () => {
  let component: WaiterOrderCardComponent;
  let fixture: ComponentFixture<WaiterOrderCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaiterOrderCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaiterOrderCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
