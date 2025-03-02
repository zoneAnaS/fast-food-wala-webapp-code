import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderNowBarComponent } from './order-now-bar.component';

describe('OrderNowBarComponent', () => {
  let component: OrderNowBarComponent;
  let fixture: ComponentFixture<OrderNowBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderNowBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderNowBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
