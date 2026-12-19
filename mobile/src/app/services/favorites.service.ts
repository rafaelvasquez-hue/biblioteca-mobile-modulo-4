import { Injectable } from '@angular/core';
import { Book } from '../models/book';
// El plugin exporta el constructor CommonJS y métodos basados en promesas.
declare const require: (name: string) => any;
const Sqlite = require('nativescript-sqlite');
interface Database {
  execSQL(sql: string, params?: (string | number)[]): Promise<unknown>;
  all(sql: string, params?: (string | number)[]): Promise<unknown[][]>;
}
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private connection?: Promise<Database>;
  private db(): Promise<Database> {
    if (!this.connection) {
      this.connection = (async () => {
        const db: Database = await new Sqlite('biblioteca.db');
        await db.execSQL('CREATE TABLE IF NOT EXISTS favorites (id INTEGER PRIMARY KEY, title TEXT NOT NULL, author TEXT NOT NULL, category TEXT NOT NULL)');
        return db;
      })().catch(error => { this.connection = undefined; throw error; });
    }
    return this.connection;
  }
  async add(book: Book): Promise<void> {
    await (await this.db()).execSQL('INSERT OR IGNORE INTO favorites (id,title,author,category) VALUES (?,?,?,?)', [book.id,book.title,book.author,book.category]);
  }
  async list(): Promise<Book[]> {
    const rows = await (await this.db()).all('SELECT id,title,author,category FROM favorites ORDER BY title');
    return rows.map(row => ({ id: Number(row[0]), title: String(row[1]), author: String(row[2]), category: String(row[3]) }));
  }
  async remove(id: number): Promise<void> { await (await this.db()).execSQL('DELETE FROM favorites WHERE id = ?', [id]); }
}
