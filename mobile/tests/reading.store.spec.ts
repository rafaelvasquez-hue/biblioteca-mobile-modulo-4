// Inicializa el compilador JIT para el paquete Angular parcialmente compilado de NgRx.
import '@angular/compiler';
import { Book } from '../src/app/models/book';
import { initialState, readingReducer, readNow, removeReading } from '../src/app/store/reading.store';

describe('readingReducer (NgRx / Redux)', () => {
  const book: Book = { id: 1, title: 'Python', author: 'Autora de prueba', category: 'Programación' };
  it('inicia con la lista vacía', () => {
    expect(readingReducer(undefined, { type: '[Test] Init' })).toEqual(initialState);
  });
  it('agrega el libro sin mutar el estado anterior', () => {
    const previous = { books: [] as Book[] };
    Object.freeze(previous.books);
    Object.freeze(previous);
    const next = readingReducer(previous, readNow({ book }));
    expect(next.books).toEqual([book]);
    expect(previous.books).toEqual([]);
    expect(next).not.toBe(previous);
  });
  it('no duplica una lectura', () => {
    const previous = readingReducer(initialState, readNow({ book }));
    expect(readingReducer(previous, readNow({ book }))).toBe(previous);
  });
  it('quita la lectura indicada', () => {
    const other = { ...book, id: 2 };
    const previous = { books: [book, other] };
    const next = readingReducer(previous, removeReading({ id: 1 }));
    expect(next.books).toEqual([other]);
    expect(previous.books.length).toBe(2);
  });
  it('conserva el estado ante acciones desconocidas', () => {
    const previous = { books: [book] };
    expect(readingReducer(previous, { type: '[Test] Desconocida' })).toBe(previous);
  });
});
