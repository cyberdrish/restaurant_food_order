import { Link } from 'react-router-dom';
import SearchOrder from '../feature/order/SearchOrder';
import Username from '../feature/user/Username';
import { Moon, Sun } from 'lucide-react';
import { useState } from 'react';

function Header() {
  const [isDarkMode, setDarkMode] = useState('false');
  function toggleTheme() {
    setDarkMode((val) => !val);
    document.documentElement.classList.toggle('dark');
  }

  return (
    <div>
      <header className="flex items-center justify-between border-b border-stone-900 bg-red-500 px-4 py-3 uppercase sm:px-6">
        <Link to="/" className="tracking-widest">
          Food Order Online
        </Link>
        <SearchOrder />
        <Username />
        {/* <p>Drish</p> */}
        <button onClick={toggleTheme}>
          {!isDarkMode ? <Sun /> : <Moon />}
        </button>
      </header>
    </div>
  );
}

export default Header;
