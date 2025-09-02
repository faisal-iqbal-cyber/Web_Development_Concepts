// Redux Slice (bookSlice.js)
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  books: [],
  filter: 'ALL', // ALL, READ, UNREAD, GENRE
  genreFilter: '',
};

const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.books.push({ ...action.payload, read: false, id: Date.now() });
    },
    removeBook: (state, action) => {
      state.books = state.books.filter(book => book.id !== action.payload);
    },
    updateBook: (state, action) => {
      const { id, title, author, genre } = action.payload;
      const book = state.books.find(book => book.id === id);
      if (book) {
        book.title = title;
        book.author = author;
        book.genre = genre;
      }
    },
    toggleReadStatus: (state, action) => {
      const book = state.books.find(book => book.id === action.payload);
      if (book) {
        book.read = !book.read;
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setGenreFilter: (state, action) => {
      state.genreFilter = action.payload;
    },
  },
});

export const {
  addBook,
  removeBook,
  updateBook,
  toggleReadStatus,
  setFilter,
  setGenreFilter,
} = bookSlice.actions;

export default bookSlice.reducer;


// store.js
import { configureStore } from '@reduxjs/toolkit';
import bookReducer from './bookSlice';

export const store = configureStore({
  reducer: {
    book: bookReducer,
  },
});


// BookForm.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addBook } from './bookSlice';

function BookForm() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && author && genre) {
      dispatch(addBook({ title, author, genre }));
      setTitle('');
      setAuthor('');
      setGenre('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Author" value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder="Genre" value={genre} onChange={e => setGenre(e.target.value)} />
      <button type="submit">Add Book</button>
    </form>
  );
}

export default BookForm;


// FilterBar.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { setFilter, setGenreFilter } from './bookSlice';

function FilterBar() {
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(setFilter('ALL'))}>All</button>
      <button onClick={() => dispatch(setFilter('READ'))}>Read</button>
      <button onClick={() => dispatch(setFilter('UNREAD'))}>Unread</button>
      <input placeholder="Filter by Genre" onChange={e => dispatch(setGenreFilter(e.target.value))} />
    </div>
  );
}

export default FilterBar;


// BookList.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeBook, toggleReadStatus, updateBook } from './bookSlice';

function BookList() {
  const { books, filter, genreFilter } = useSelector(state => state.book);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');
  const [editGenre, setEditGenre] = useState('');

  const filteredBooks = books.filter(book => {
    if (filter === 'READ') return book.read;
    if (filter === 'UNREAD') return !book.read;
    return true;
  }).filter(book => book.genre.toLowerCase().includes(genreFilter.toLowerCase()));

  const handleUpdate = (id) => {
    dispatch(updateBook({ id, title: editTitle, author: editAuthor, genre: editGenre }));
    setEditId(null);
  };

  return (
    <ul>
      {filteredBooks.map(book => (
        <li key={book.id}>
          {editId === book.id ? (
            <>
              <input value={editTitle} onChange={e => setEditTitle(e.target.value)} />
              <input value={editAuthor} onChange={e => setEditAuthor(e.target.value)} />
              <input value={editGenre} onChange={e => setEditGenre(e.target.value)} />
              <button onClick={() => handleUpdate(book.id)}>Save</button>
              <button onClick={() => setEditId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <strong>{book.title}</strong> by {book.author} [{book.genre}] - 
              <em>{book.read ? 'Read' : 'Unread'}</em>
              <button onClick={() => setEditId(book.id) || (setEditTitle(book.title), setEditAuthor(book.author), setEditGenre(book.genre))}>Edit</button>
              <button onClick={() => dispatch(toggleReadStatus(book.id))}>Toggle Read</button>
              <button onClick={() => dispatch(removeBook(book.id))}>Remove</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default BookList;


// App.jsx
import React from 'react';
import BookForm from './BookForm';
import FilterBar from './FilterBar';
import BookList from './BookList';

function App() {
  return (
    <div>
      <h1>Book Library App</h1>
      <BookForm />
      <FilterBar />
      <BookList />
    </div>
  );
}

export default App;


// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
