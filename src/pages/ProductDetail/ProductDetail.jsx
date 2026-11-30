//This should show the details of a product when a user clicks on it from the home page.
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./ProductDetail.css";

function ProductDetail({addToCart}) {
    const { id } = useParams();
    const [toy, setToy] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function fetchToy() {
            try{
                const responce = await fetch(`http://localhost:5001/api/toys/${id}`);
                const data = await responce.json();
                setToy(data);
            }catch(err){
                console.error('Error');
            }finally{
                setLoading(false);
            }
        }
        fetchToy();
    }, [id]);
    if(loading) return <h2>Loading Toy</h2>
    if(!toy) return <h2>Toy not found!</h2>
    return (
        <div className="productdetail-container">
            <div className="product-details">
                <img src={toy.image} alt={toy.name}/>
                <div className="product-details-info">
                   <h2>{toy.name}</h2>
                   <p>{toy.description}</p>
                   <p>Price: ${toy.price}</p>
                   <button onClick={() => addToCart(toy)} disabled= {toy.stock === 0}> Add To Cart</button>
                   {toy.stock === 0 && (
                    <p className="out-of-stock-msg">Sorry! This item is out of stock.</p>
                   )}
                </div>
            </div>
        </div>
    )
}
export default ProductDetail;