import { useState } from 'react';

const Header = () => {
  const [search, setSearch] = useState(undefined);

  return (
    <header>
      <div className="logo"></div>
      <div className="search-bar">
        <form action="handleSubmit()">
          <input type="text" name="search-input" id="search-input" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button type="submit">🔎</button>
        </form>
      </div>
      <nav></nav>
    </header>
  );
};

export default Header;
