import ProductCard from "../../components/ProductCard/ProductCard";
import { useState, useEffect } from "react";
import "./Home.css"
import { API_URL } from "../../config";

function Home() {
    const [toys, setToys] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function fetchToys() {
          try{
            const response = await fetch(`${API_URL}/api/toys`);
            const data = await response.json();
            setToys(data);
          }catch(err){
            console.error('Error');
          }finally{
            setLoading(false);
          }
        }
        fetchToys();
    }, [])
    return (
        <div className="home-page-container">
            <div className="page-banner">
                <h1>The Toy Store</h1>
                <p>Find your child's forever friend!</p>
            </div>
            <div className="products-containers">
                {toys.map((toy) => (
                    <ProductCard key={toy.id} toy={toy}/>
                ))}
            </div>

        </div>
    )
}
export default Home;