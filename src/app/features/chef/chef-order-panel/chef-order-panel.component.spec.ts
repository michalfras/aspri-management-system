import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChefOrderPanelComponent } from './chef-order-panel.component';

describe('ChefOrderPanelComponent', () => {
  let component: ChefOrderPanelComponent;
  let fixture: ComponentFixture<ChefOrderPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefOrderPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChefOrderPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
