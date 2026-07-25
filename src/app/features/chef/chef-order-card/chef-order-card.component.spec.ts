import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChefOrderCardComponent } from './chef-order-card.component';

describe('ChefOrderCardComponent', () => {
  let component: ChefOrderCardComponent;
  let fixture: ComponentFixture<ChefOrderCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefOrderCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChefOrderCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
