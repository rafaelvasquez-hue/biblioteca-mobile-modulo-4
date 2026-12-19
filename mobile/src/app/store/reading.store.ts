import { createAction, createReducer, createSelector, on, props } from '@ngrx/store';
import { Book } from '../models/book';
export interface ReadingState { books: Book[]; }
export interface AppState { reading: ReadingState; }
export const readNow = createAction('[Favoritos] Leer ahora', props<{ book: Book }>());
export const removeReading = createAction('[Inicio] Quitar lectura', props<{ id: number }>());
export const initialState: ReadingState = { books: [] };
export const readingReducer = createReducer(initialState,
  on(readNow, (state, { book }) => state.books.some(item => item.id === book.id) ? state : { ...state, books: [...state.books, book] }),
  on(removeReading, (state, { id }) => ({ ...state, books: state.books.filter(book => book.id !== id) }))
);
export const selectReadingBooks = createSelector((state: AppState) => state.reading, reading => reading.books);
