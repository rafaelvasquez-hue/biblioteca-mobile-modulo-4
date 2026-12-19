import { Component, OnInit, NgZone } from '@angular/core';
import { Store } from '@ngrx/store';
import { Book } from '../models/book';
import { FavoritesService } from '../services/favorites.service';
import { AppState, readNow } from '../store/reading.store';
@Component({ selector: 'ns-favorites', template: `
<ScrollView><StackLayout class="content">
  <Label text="Mis favoritos" class="heading"></Label>
  <Label text="Guardados en el dispositivo con SQLite." class="muted" textWrap="true"></Label>
  <Label [text]="message" class="notice" textWrap="true"></Label>
  <Label *ngIf="!loading && !books.length" text="No tienes favoritos todavía." class="empty"></Label>
  <StackLayout *ngFor="let book of books" class="card">
    <Label [text]="book.title" class="book-title" textWrap="true"></Label>
    <Label [text]="book.category" class="muted"></Label>
    <Button text="Leer ahora" class="primary" (tap)="read(book)"></Button>
    <Button text="Quitar favorito" class="secondary" (tap)="remove(book.id)" [isEnabled]="!loading"></Button>
  </StackLayout>
</StackLayout></ScrollView>` })
export class FavoritesComponent implements OnInit {
  books: Book[] = []; message = ''; loading = true;
  constructor(private favorites: FavoritesService, private store: Store<AppState>, private zone: NgZone) {}
  ngOnInit(): void { void this.refresh(); }
  private async refresh(): Promise<void> {
    this.loading = true;
    try { const books = await this.favorites.list(); this.zone.run(() => this.books = books); }
    catch { this.zone.run(() => this.message = 'No se pudieron cargar los favoritos.'); }
    finally { this.zone.run(() => this.loading = false); }
  }
  read(book: Book): void { this.store.dispatch(readNow({ book })); this.message = 'Enviado a Leer ahora. Revisa Inicio.'; }
  async remove(id: number): Promise<void> {
    if (this.loading) return;
    this.loading = true;
    try { await this.favorites.remove(id); await this.refresh(); }
    catch { this.zone.run(() => { this.message = 'No se pudo eliminar el favorito.'; this.loading = false; }); }
  }
}
