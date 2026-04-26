import Header from './Header';
import Footer from './Footer';

const MainLayout = ({ children, isLoggedIn, userRole }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header isLoggedIn={isLoggedIn} userRole={userRole} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer userRole={userRole}/>
    </div>
  );
};

export default MainLayout;