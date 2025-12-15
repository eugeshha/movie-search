import { NavLink } from 'react-router-dom';
import './Navigation.css';

/** Компонент навигации между страницами. */
const Navigation = () => {
  return (
    <nav className="navigation">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `nav-link ${isActive ? 'active' : ''}`
        }
        end
      >
        Поиск
      </NavLink>
      <NavLink
        to="/favorites"
        className={({ isActive }) =>
          `nav-link ${isActive ? 'active' : ''}`
        }
      >
        Избранное
      </NavLink>
    </nav>
  );
};

export default Navigation;
