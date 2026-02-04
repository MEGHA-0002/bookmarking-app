import { useState } from "react";

function BookmarkPage() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

  function addBookmark() {
    if (bookmarks.length >= 5) {
      alert("You can add only 5 bookmarks");
      return;
    }

    const newBookmark = {
      id: Date.now(),
      title,
      url,
      time: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "bookmarks",
      JSON.stringify([...bookmarks, newBookmark])
    );

    setTitle("");
    setUrl("");
  }

  function deleteBookmark(id) {
    const updated = bookmarks.filter((b) => b.id !== id);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  }

  function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.reload();
  }

  // Search logic
  const filtered = bookmarks.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.url.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const itemsPerPage = 2;
  const startIndex = (page - 1) * itemsPerPage;
  const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container">
      <h2>Bookmarks</h2>

      <input
        placeholder="Bookmark title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Bookmark URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={addBookmark}>Add Bookmark</button>

      <input
        placeholder="Search bookmarks..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {paginated.map((b) => (
        <div key={b.id} className="bookmark-item">
          <strong>{b.title}</strong>
          <div>{b.url}</div>
          <small>{b.time}</small>
          <button onClick={() => deleteBookmark(b.id)}>Delete</button>
        </div>
      ))}

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>

      <button
        onClick={() => setPage(page + 1)}
        disabled={startIndex + itemsPerPage >= filtered.length}
      >
        Next
      </button>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default BookmarkPage;
