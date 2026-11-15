import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvToggelPageComponent } from './cv-toggel-page.component';

describe('CvToggelPageComponent', () => {
  let component: CvToggelPageComponent;
  let fixture: ComponentFixture<CvToggelPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvToggelPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CvToggelPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
