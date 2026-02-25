import React from "react";

function BookList({ books, deleteBook, editBook, toggleStatus }) {
  if (books.length === 0) return <p>No books available.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>ISBN</th>
          <th>Category</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td>{book.title}</td>
            <td>{book.author}</td>
            <td>{book.isbn}</td>
            <td>{book.category}</td>
            <td>{book.status}</td>
            <td>
              <button onClick={() => editBook(book)}>Edit</button>
              <button onClick={() => deleteBook(book.id)}>Delete</button>
              <button onClick={() => toggleStatus(book.id)}>
                Toggle Status
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BookList;