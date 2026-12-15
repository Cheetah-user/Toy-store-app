import ProductCard from "../../components/ProductCard/ProductCard";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import './CategoryLayout.css';
import { API_URL } from "../../config";

function CategoryLayout() {
    const {name} = useParams();
    const [category, setCategory] = useState([]);
    const [toy, setToy] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function fetchCategory() {
            try{
              const toysRes = await fetch(`${API_URL}/api/toys`);
              const categoryRes = await fetch(`${API_URL}/api/categories`);
              const toysData = await toysRes.json();
              const categoryData = await categoryRes.json();
              setToy(toysData);
              setCategory(categoryData);
            }catch(err){
              console.error('Error');
            }finally{
                setLoading(false);
            }
        }
        fetchCategory();
    }, []);
    if(loading) return <h2>Loading...</h2>
    const currentCategory = category.find((cat) => cat.name.toLowerCase() === name.toLowerCase());
    if(!currentCategory) return <h2>Category Not Found!</h2>
    const filteredCategory = toy.filter((item) => item.category_id === currentCategory.id);

    return (
        <div className="category-container">
            <div className="page-banner">
                <img src={currentCategory.image} alt={currentCategory.name}/>
                <div className="page-banner-text">
                  <h1>{name}</h1>
                  <p>{currentCategory.description}</p>
                </div>
            </div>
            <div className="products-containers">
                {filteredCategory.map((toy) => (
                    <ProductCard key={toy.id} toy={toy}/>
                ))}
            </div>
        </div>
    )
}
export default CategoryLayout;