const books = require('./books.json');
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
function searchBooks(query = '') {
  const q = normalize(query);
  return books.filter(book => normalize([book.title, book.author, book.category].join(' ')).includes(q));
}
module.exports = { searchBooks };
