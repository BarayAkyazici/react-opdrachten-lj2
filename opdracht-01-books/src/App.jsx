import './App.css'
import BookList from "./components/BookList";
import Header from "./components/Header"
import Layout from './components/Layout';

import { useState } from 'react';

function App() {

    return (
        <>
        <h1>Opdracht 1 - Books</h1>
        <Layout>
            <Header />
            <BookList />
        </Layout>
        </>
    )
}

export default App;
