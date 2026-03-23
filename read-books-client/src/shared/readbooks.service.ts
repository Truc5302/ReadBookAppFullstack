import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment.development';
import { Readbooks } from './readbooks.model';

@Injectable({
  providedIn: 'root',
})
export class ReadbooksService {
  constructor(private http: HttpClient) {}

  url: string = environment.apiUrl + '/books';

  getBooks() {
    return this.http.get(this.url);
  }

  addBook(book: Readbooks) {
    return this.http.post(this.url, book);
  }

  deleteBook(id: string) {
    return this.http.delete(`${this.url}/${id}`);
  }
}
