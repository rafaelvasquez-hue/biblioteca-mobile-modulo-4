const express = require('express');
const { searchBooks } = require('./catalog');
const app = express();
app.disable('x-powered-by');
app.get('/', (_req, res) => res.json({ name: 'Biblioteca Mobile API', endpoint: '/api/books?q=Python' }));
app.get('/api/books', (req, res) => {
  const q = req.query.q ?? '';
  if (typeof q !== 'string' || q.length > 200) return res.status(400).json({ error: 'Consulta inválida' });
  res.json(searchBooks(q));
});
if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => console.log(`API en http://localhost:${port}/api/books`));
}
module.exports = app;
