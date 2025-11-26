import { useState } from 'react';

const Header = () => {
  const [search, setSearch] = useState(undefined);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(search);
    // TODO SEARCH FUNCTION
  };

  return (
    <header>
      <div className="logo">Playable ♫</div>
      <div className="search-bar">
        <form action={handleSubmit}>
          <input type="text" name="search-input" id="search-input" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button type="submit">🔎</button>
        </form>
      </div>
      <div className="sign-buttons">
        <button className="sign-up">Sign up</button>
        <button className="log-in">Log in</button>
      </div>
    </header>
  );
};

export default Header;
