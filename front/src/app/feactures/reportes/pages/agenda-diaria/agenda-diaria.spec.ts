import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgendaDiaria } from './agenda-diaria';

describe('AgendaDiaria', () => {
  let component: AgendaDiaria;
  let fixture: ComponentFixture<AgendaDiaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendaDiaria],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendaDiaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
