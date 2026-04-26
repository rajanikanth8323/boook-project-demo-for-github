import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", description: "" });
  const [editId, setEditId] = useState(null);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:8000/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const submit = async () => {
    if (editId) {
      await axios.put(`http://localhost:8000/books/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("http://localhost:8000/books", form);
    }
    setForm({ title: "", author: "", description: "" });
    fetchBooks();
  };

  const editBook = (book) => {
    setForm(book);
    setEditId(book.id);
  };

  const deleteBook = async (id) => {
    await axios.delete(`http://localhost:8000/books/${id}`);
    fetchBooks();
  };

  return (
    <div className="main-container">
      <h1>Book CRUD</h1>
      <form
        onSubmit={e => {
          e.preventDefault();
          submit();
        }}
        style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}
      >
        <input
          placeholder="Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          required
          style={{ padding: 10, borderRadius: 6, border: '1px solid #c7d2fe', fontSize: 16 }}
        />
        <input
          placeholder="Author"
          value={form.author}
          onChange={e => setForm({ ...form, author: e.target.value })}
          required
          style={{ padding: 10, borderRadius: 6, border: '1px solid #c7d2fe', fontSize: 16 }}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          rows={3}
          style={{ padding: 10, borderRadius: 6, border: '1px solid #c7d2fe', fontSize: 16, resize: 'vertical' }}
        />
        <button className="btn" type="submit">
          {editId ? "Update Book" : "Add Book"}
        </button>
      </form>
      <div style={{ textAlign: 'left' }}>
        {books.length === 0 ? (
          <p style={{ color: '#64748b', textAlign: 'center' }}>No books found. Add your first book!</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {books.map((b) => (
              <li
                key={b.id}
                style={{
                  background: '#f1f5f9',
                  borderRadius: 10,
                  marginBottom: 18,
                  padding: '18px 16px',
                  boxShadow: '0 2px 8px rgba(99,102,241,0.06)',
                  position: 'relative',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 18, color: '#3730a3' }}>{b.title}</div>
                <div style={{ color: '#6366f1', fontSize: 15, marginBottom: 6 }}>by {b.author}</div>
                {b.description && (
                  <div style={{ color: '#334155', fontSize: 15, marginBottom: 10 }}>
                    {b.description}
                  </div>
                )}
                <button className="btn" style={{ marginRight: 10, padding: '7px 18px', fontSize: 15 }} onClick={() => editBook(b)}>
                  Edit
                </button>
                <button className="btn" style={{ background: '#f87171', backgroundImage: 'none', color: '#fff', padding: '7px 18px', fontSize: 15 }} onClick={() => deleteBook(b.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;