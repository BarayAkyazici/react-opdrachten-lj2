import './App.css'
import BookList from "./components/BookList";
import Header from "./components/Header"
import Layout from './components/Layout';

import { BrowserRouter, Route, Routes } from 'react-router';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Navigation from './pages/Navigation';
import NoPage from './pages/NoPage';


import { useState } from 'react';

function App() {

    return (
        <>  
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/navigation" element={<Navigation />} />
                    <Route path="/booklist" element={<BookList />} />
                    <Route path="*" element={<NoPage />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App;
