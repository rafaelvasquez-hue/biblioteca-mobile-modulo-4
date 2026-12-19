import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Book } from '../models/book';
import { SettingsService } from '../services/settings.service';
import { AppState, selectReadingBooks, removeReading } from '../store/reading.store';
@Component({ selector: 'ns-home', template: `
<ScrollView><StackLayout class="content">
  <Label [text]="'Hola, ' + username" class="heading" textWrap="true"></Label>
  <Label text="Tu próxima lectura comienza aquí." class="muted" textWrap="true"></Label>
  <Label text="Leer ahora" class="section"></Label>
  <StackLayout *ngIf="books$ | async as books">
    <Label *ngIf="!books.length" text="Aún no tienes lecturas. Agrega libros desde Favoritos." class="empty" textWrap="true"></Label>
    <StackLayout *ngFor="let book of books" class="card">
      <Label [text]="book.title" class="book-title" textWrap="true"></Label>
      <Label [text]="book.category" class="muted"></Label>
      <Button text="Quitar de la lista" class="secondary" (tap)="remove(book.id)"></Button>
    </StackLayout>
  </StackLayout>
</StackLayout></ScrollView>` })
export class HomeComponent {
  readonly books$: Observable<Book[]>;
  readonly username: string;
  constructor(private store: Store<AppState>, settings: SettingsService) {
    this.books$ = this.store.select(selectReadingBooks);
    this.username = settings.getUsername();
  }
  remove(id: number): void { this.store.dispatch(removeReading({ id })); }
}
