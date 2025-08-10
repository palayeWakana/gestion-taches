import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembresEquipesComponent } from './membres-equipes.component';

describe('MembresEquipesComponent', () => {
  let component: MembresEquipesComponent;
  let fixture: ComponentFixture<MembresEquipesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MembresEquipesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MembresEquipesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
