import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadbooksDetailComponent } from './readbooks-detail.component';

describe('ReadbooksDetailComponent', () => {
  let component: ReadbooksDetailComponent;
  let fixture: ComponentFixture<ReadbooksDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadbooksDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReadbooksDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
