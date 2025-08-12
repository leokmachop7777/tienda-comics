import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main className="pt-20 px-4">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
