const test = require('node:test');
const assert = require('node:assert/strict');
const { searchBooks } = require('../catalog');
test('catálogo completo', () => assert.equal(searchBooks('').length, 10));
test('búsqueda por título sin distinguir mayúsculas', () => assert.equal(searchBooks('PYTHON')[0].id, 1));
test('búsqueda por categoría sin tilde', () => assert.equal(searchBooks('programacion').length, 4));
test('consulta inexistente', () => assert.deepEqual(searchBooks('xyz123'), []));
