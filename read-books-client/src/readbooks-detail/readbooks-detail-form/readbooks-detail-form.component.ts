import { Component } from '@angular/core';
import { ReadbooksService } from '../../shared/readbooks.service';
import { DatePipe, NgFor } from '@angular/common';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { Readbooks } from '../../shared/readbooks.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-readbooks-detail-form',
  standalone: true,
  imports: [NgFor, FormsModule, DatePipe],
  templateUrl: './readbooks-detail-form.component.html',
  styleUrl: './readbooks-detail-form.component.scss',
})
export class ReadbooksDetailFormComponent {
  years: number[] = [];
  formData: Readbooks = new Readbooks();
  constructor(
    public service: ReadbooksService,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    const currentYear = new Date().getFullYear();

    for (let year = currentYear; year >= 1960; year--) {
      this.years.push(year);
    }
  }

  onSubmit(form: NgForm) {
    this.service.addBook(form.value).subscribe({
      next: (response) => {
        console.log('Book added successfully:', response);
        this.toastr.success('Book added successfully!');
        form.resetForm();
        window.location.reload();
      },
      error: (error) => {
        console.error('Error adding book:', error);
      },
    });
  }
}
