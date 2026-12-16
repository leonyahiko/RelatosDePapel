import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { test } from "node:test"

const books = JSON.parse(readFileSync(new URL("../src/data/books.json", import.meta.url), "utf8"))
const fields = ["id", "title", "author", "genre", "description", "price", "currency", "stock", "rating", "image"]

test("todos los libros respetan el contrato de diez atributos y sus tipos", () => {
  assert.ok(Array.isArray(books) && books.length > 0)
  for (const book of books) {
    for (const key of fields) assert.ok(Object.hasOwn(book, key), `${book.id}: falta ${key}`)
    for (const key of ["id", "title", "author", "genre", "description", "image"]) {
      assert.equal(typeof book[key], "string", `${book.id}.${key}`)
      assert.ok(book[key].trim().length > 0, `${book.id}.${key}`)
    }
    assert.ok(Number.isFinite(book.price) && book.price >= 0, `${book.id}: precio`)
    assert.equal(book.currency, "EUR", `${book.id}: moneda`)
    assert.ok(Number.isSafeInteger(book.stock) && book.stock >= 0, `${book.id}: stock`)
    assert.ok(Number.isFinite(book.rating) && book.rating >= 0 && book.rating <= 5, `${book.id}: rating`)
  }
})

test("IDs únicos para conectar catálogo, detalle, carrito y checkout", () => {
  assert.equal(new Set(books.map((book) => book.id)).size, books.length)
})

test("cada portada del contrato existe en public/books", () => {
  for (const book of books) {
    assert.match(book.image, /^\/books\/[^/]+\.webp$/)
    assert.ok(existsSync(new URL(`../public${book.image}`, import.meta.url)), book.image)
  }
})
