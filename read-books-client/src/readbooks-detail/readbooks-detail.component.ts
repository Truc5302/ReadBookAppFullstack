import { Component, OnInit } from '@angular/core';
import { ReadbooksDetailFormComponent } from './readbooks-detail-form/readbooks-detail-form.component';
import { ReadbooksService } from '../shared/readbooks.service';
import { Readbooks } from '../shared/readbooks.model';
import { NgFor } from '@angular/common';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-readbooks-detail',
  standalone: true,
  imports: [ReadbooksDetailFormComponent, NgFor, DatePipe],
  templateUrl: './readbooks-detail.component.html',
  styleUrl: './readbooks-detail.component.scss',
})
export class ReadbooksDetailComponent implements OnInit {
  constructor(public service: ReadbooksService) {}
  books: Readbooks[] = [];

  ngOnInit(): void {
    this.service.getBooks().subscribe({
      next: (response) => {
        console.log(response);
        this.books = (response as Readbooks[]).sort((a, b) => {
          return new Date(b.endDate).getTime() - new Date(a.endDate).getTime();
        });
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  onDelete(id: string): void {
    if (confirm('Are you sure you want to delete this book?')) {
      this.service.deleteBook(id).subscribe({
        next: (response) => {
          console.log(response, 'Book deleted successfully');
          this.books = this.books.filter((book) => book.bookId !== id);
        },
        error: (error) => {
          console.error(error);
        },
      });
    }
  }
}
