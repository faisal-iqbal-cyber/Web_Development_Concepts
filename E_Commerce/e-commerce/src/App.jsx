import React from 'react';
import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import HomeScreen from './Screen/HomeScreen';
import products from './products';

function App() {
  return (
    <>
      <Header />
      {/* Push content below fixed navbar */}
      <main className="py-3" style={{ marginTop: '80px' }}>
        <HomeScreen />
      </main>
      <Footer />
    </>
  );
}

export default App;
