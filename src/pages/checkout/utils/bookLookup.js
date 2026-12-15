import books from "../../../data/books.json"

/**
 * @param {string} bookId
 * @returns {typeof books[number] | undefined}
 */
export function findBookById(bookId) {
  return books.find((book) => book.id === bookId)
}