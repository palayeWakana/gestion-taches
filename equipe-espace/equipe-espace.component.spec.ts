import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipeEspaceComponent } from './equipe-espace.component';

describe('EquipeEspaceComponent', () => {
  let component: EquipeEspaceComponent;
  let fixture: ComponentFixture<EquipeEspaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipeEspaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipeEspaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
