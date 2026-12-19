import { Injectable } from '@angular/core';
import { Http } from '@nativescript/core';
import { API_BASE_URL } from '../config/api.config';
import { Book } from '../models/book';
@Injectable({ providedIn: 'root' })
export class BooksService {
  async search(query: string): Promise<Book[]> {
    if (API_BASE_URL.includes('REEMPLAZAR')) throw new Error('Configura primero la URL de Ngrok en api.config.ts.');
    const response = await Http.request({
      url: `${API_BASE_URL.replace(/\/+$/, '')}/api/books?q=${encodeURIComponent(query.trim())}`,
      method: 'GET', headers: { Accept: 'application/json', 'ngrok-skip-browser-warning': 'true' }, timeout: 15000
    });
    if (response.statusCode !== 200) throw new Error(`Error HTTP ${response.statusCode}`);
    const data = response.content?.toJSON();
    if (!Array.isArray(data)) throw new Error('El servidor no devolvió una lista válida.');
    return data as Book[];
  }
}
