import React, {useState,useEffect} from "react";
function BookForm({ saveBook, editingBook }) {
    const [book, setBook] = useState({
        title: "",
        author: "",
        isbn: "",
        category: "",
        status: "Available"
    });

    useEffect(()=>{
        if(editingBook)setBook(editingBook);
    }, [editingBook]);

    const handleChange = (e) => {
        setBook({...book, [e.target.name]: e.target.value});
    };

    const handleSubmit = (e) =>{
        e.preventDefault();
        saveBook(book);
        setBook({
            title: "",
            author: "",
            isbn: "",
            category: "",
            status: "Available",
        });
    };

    return (
        <form onSubmit={handleChange} className="form">
            <input name="title" placeholder="Title" value={book.title} onChange={handleChange}required/>
            <input name="author" placeholder="Author" value={book.author} onChange={handleChange}required/>
            <input name="isbn" placeholder="ISBN" value={book.isbn} onChange={handleChange}required/>
            <input name="category" placeholder="Category" value={book.category} onChange={handleChange}required/>

        <select name="status" value={book.status} onChange={handleChange}>
            <option>Available</option>
            <option>Borrowed</option>
        </select>

        <button type="submit">
        {editingBook ? "Update Book" : "Add Book"}
        </button>
        </form>

    );
}

export default BookForm;