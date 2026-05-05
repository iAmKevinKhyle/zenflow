import Header from './Header';
import Footer from './Footer';

const MainLayout = ({ children, isLoggedIn, userRole, isMaintenance }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header isLoggedIn={isLoggedIn} userRole={userRole} isMaintenance={isMaintenance} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer userRole={userRole} isMaintenance={isMaintenance}/>
    </div>
  );
};

export default MainLayout;