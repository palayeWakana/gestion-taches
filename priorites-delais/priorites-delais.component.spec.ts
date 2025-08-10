import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrioritesDelaisComponent } from './priorites-delais.component';

describe('PrioritesDelaisComponent', () => {
  let component: PrioritesDelaisComponent;
  let fixture: ComponentFixture<PrioritesDelaisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrioritesDelaisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrioritesDelaisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
