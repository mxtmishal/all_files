// import react, { useState } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router'
// import Home from './components/Home'
// import Contact from './components/Contact'
// import Products from './components/Products'
// import Navbar from './components/Navbar'
// import Footer from './components/Footer'


// function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path='' Component={<Home />} />
//           <Route path='/contact' Component={Contact} />
//           <Route path='/products' Component={Products} />
//         </Routes>
//         <Footer />
//       </BrowserRouter>
//     </div>
//   )
// }
// export default App


///////////////////////////////////////////////////////////////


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


/////////////////////////////////////////////////////////////////////////


// import React, { useMemo} from "react";
// import { useState } from "react";

// const App = () => {
//     const [count, setCount] = useState(0)
//     const [number, setNumber] = useState(1)

//     const doubleNumber = useMemo(() => {
//       console.log("Calculating ....")
//       return number * 2
//     }, [number])
//     console.log("doubleNumber:", doubleNumber)

//     return (
//       <div>
//         <h1>{doubleNumber}</h1>

//         <button onClick={() => setNumber(number + 1)}>increase number</button>
//         <button onClick={() => setCount(count + 1)}>increase count</button>

//       </div>
//     )}
//     export default App

///////////////////////////////////////////////////////////



// import React, { useState}  from "react";
// import Child from "./components/Child";

// const App = () => {
//   const [count, setCount] = useState(0)

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increase Count</button>
//       <Child name="mishal" />
//       </div>
//   )
// }

// export default App


//////////////////////////////////////////////////////////////////

//  import React, { useMemo} from "react";
//  import { useState } from "react";

//  const App = () => {
//      const [count, setCount] = useState(0)
//      const [number, setNumber] = useState(1)

//      function showSquare(num){
//         console.log("Calculating square...")
//         for(let i = 0; i < 1000000000; i++){}
//         return num * num
//       }

//       const squaredNumber = useMemo(() => showSquare(number), [number])

//       return (
//         <div>
//           <h1>{squaredNumber}</h1>

//           <button onClick={() => setNumber(number + 1)}>Increase Number</button>
//           <button onClick={() => setCount(count + 1)}>Increase Count</button>

//         </div>
//       )
//     }
//     export default App


/////////////////////////////////////////////////////////////////////



// import React, {useCallback ,useState}  from "react";
// import Child from "./components/Child";

// const App = () => {
//   const [count, setCount] = useState(0)
//   const [number,setNumber]= useState(0)

//   const handleChange = useCallback(()=>{
//     console.log("handle change")
//     setNumber(number+1)
//   },[number])
//   return (
//     <div>
//       <h1>count: { count}</h1>
//       <h2>number: { number}</h2>
//       <button onClick={() => setCount(count + 1)}>Increase Count</button>
//       <button onClick={handleChange}>increase number</button>
//     <Child handleChange={handleChange}/>
//     </div>
//   )
// }
// export default App


////////////////////////////////////////////////////////////

import React, {useState}  from "react";
import ThemeContext from "./contexts/ThemeContext";
import Home from "./Home";
import NotAccessContext from "./NotAccessContext";

const App = () => {
  const [theme, setTheme] = useState("light")
  console.log(theme)

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#333" : "#fff",
      }}
    className="w-screen h-screen flex items-center justify-center">
      <ThemeContext.Provider value={{theme, setTheme}}>
        <Home />
        <NotAccessContext />
      </ThemeContext.Provider>
    </div>
  )
}
export default App