import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadbooksDetailFormComponent } from './readbooks-detail-form.component';

describe('ReadbooksDetailFormComponent', () => {
  let component: ReadbooksDetailFormComponent;
  let fixture: ComponentFixture<ReadbooksDetailFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadbooksDetailFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReadbooksDetailFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
