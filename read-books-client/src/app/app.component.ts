import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReadbooksDetailComponent } from '../readbooks-detail/readbooks-detail.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ReadbooksDetailComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'read-books-client';
}
