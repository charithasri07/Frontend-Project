import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children, onSearch }) => {
  const { user } = useAuth();

  return (
    <div className="app-layout">
      <Navbar onSearch={onSearch} />
      <div className="main-container">
        {user && <Sidebar />}
        <main className={user ? 'content with-sidebar' : 'content'}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
