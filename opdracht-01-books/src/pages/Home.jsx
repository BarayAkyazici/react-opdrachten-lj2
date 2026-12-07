import Layout from "../components/Layout";
import Header from "../components/Header";
import BookList from "../components/BookList";

const Home = () => {
    return ( 
        <>
            <main>
                <h1>Home Pagina</h1>
                <p>Welkom op onze website!</p>
            </main>            
            <Layout>
                <BookList />
            </Layout>
        </>
    );
}

export default Home;