import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaiterOrderPanelComponent } from './waiter-order-panel.component';

describe('WaiterOrderPanelComponent', () => {
  let component: WaiterOrderPanelComponent;
  let fixture: ComponentFixture<WaiterOrderPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaiterOrderPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaiterOrderPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
