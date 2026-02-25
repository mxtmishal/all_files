// import React, { useState, useEffect }  from "react";
// import BookForm from "./components/BookForm";
// import BookList from "./components/BookList";
// import SearchBar from "./components/SearchBar";
// import "./App.css";


// function App(){
//     const [books,setBooks]= useState([]);
//     const [editingBook,setEditingBook]= useState(null);
//     const [searchTerm,setSearchTerm]= useState("");

//     useEffect(()=>{
//         const storedBooks = JSON.parse(localStorage.getItem("books"))
//         if (storedBooks)setBooks(storedBooks);
//     },[]);

//     useEffect(()=>{
//         localStorage.setItem("books",JSON.stringify(books));
//     },[books]);

//     const saveBook = (book)=>{
//         if (editingBook){
//             setBooks(
//                 books.map((b) => (b.id === editingBook.id ? book :b))
//             );
//             setEditingBook(null);
//         }else{
//             setBooks([...books,  {...book,id: Date.now() }]);
//         }
//     };

//     const deleteBook = (id) =>{
//         setBooks(books.filter((b)=> b.id !== id));
//     };

//     const toggleStatus = (id) =>{
//         setBooks(
//             books.map((b) =>
//                 b.id === id 
//                 ? {...b, status: b.status === "Available" ? "Borrowed" : "Available" }
//                 : b
//             )
//         );
//     };

//     const filteredBooks = books.filter(
//         (b) =>
//             b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             b.author.toLowerCase().includes(searchTerm.toLowerCase())
// );

//     return(
//         <div className="container">
//             <h1>Library Management </h1>
//             <SearchBar setSearchTerm={setSearchTerm} />
//             <BookForm 
//                 saveBook={saveBook}
//                 editingBook={editingBook}
//             />
//             <BookList
//                 books={filteredBooks}
//                 deleteBook={deleteBook}
//                 editBook={setEditingBook}
//                 toggleStatus={toggleStatus}
//             />
//         </div>
//     );
// }

// export default App;