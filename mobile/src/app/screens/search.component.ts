import { Component, OnInit, NgZone } from '@angular/core';
import { Book } from '../models/book';
import { BooksService } from '../services/books.service';
import { FavoritesService } from '../services/favorites.service';
@Component({ selector: 'ns-search', template: `
<ScrollView><StackLayout class="content">
  <Label text="Buscar libros" class="heading"></Label>
  <Label text="Filtra por título, autor o categoría." class="muted"></Label>
  <TextField [(ngModel)]="query" hint="Ej. Python" returnKeyType="search" (returnPress)="search()" class="field"></TextField>
  <Button text="Buscar" class="primary" (tap)="search()" [isEnabled]="!busy"></Button>
  <ActivityIndicator [busy]="busy" *ngIf="busy"></ActivityIndicator>
  <Label [text]="message" class="notice" textWrap="true"></Label>
  <StackLayout *ngFor="let book of books" class="card">
    <GridLayout columns="*,auto">
      <StackLayout col="0"><Label [text]="book.title" class="book-title" textWrap="true"></Label>
      <Label [text]="book.category" class="muted"></Label></StackLayout>
      <Button col="1" [text]="favoriteIds.has(book.id) ? '★' : '☆'" class="star" (tap)="favorite(book)" [isEnabled]="!saving"></Button>
    </GridLayout>
    <Label [text]="book.author" class="muted"></Label>
  </StackLayout>
</StackLayout></ScrollView>` })
export class SearchComponent implements OnInit {
  query = ''; books: Book[] = []; favoriteIds = new Set<number>(); busy = false; saving = false; message = '';
  constructor(private api: BooksService, private favorites: FavoritesService, private zone: NgZone) {}
  async ngOnInit(): Promise<void> {
    try { const books = await this.favorites.list(); this.zone.run(() => this.favoriteIds = new Set(books.map(book => book.id))); }
    catch { this.zone.run(() => this.message = 'No se pudieron cargar los favoritos locales.'); }
  }
  async search(): Promise<void> {
    if (this.busy) return;
    this.busy = true; this.message = ''; this.books = [];
    try { const books = await this.api.search(this.query); this.zone.run(() => { this.books = books; this.message = `${books.length} resultado(s)`; }); }
    catch (error) { this.zone.run(() => this.message = error instanceof Error ? error.message : 'No se pudo conectar con la API.'); }
    finally { this.zone.run(() => this.busy = false); }
  }
  async favorite(book: Book): Promise<void> {
    if (this.saving) return;
    this.saving = true;
    try {
      if (this.favoriteIds.has(book.id)) { await this.favorites.remove(book.id); this.zone.run(() => { this.favoriteIds.delete(book.id); this.message = 'Favorito eliminado.'; }); }
      else { await this.favorites.add(book); this.zone.run(() => { this.favoriteIds.add(book.id); this.message = 'Favorito guardado.'; }); }
    } catch { this.zone.run(() => this.message = 'No se pudo guardar el cambio.'); }
    finally { this.zone.run(() => this.saving = false); }
  }
}
