//This should show the details of a product when a user clicks on it from the home page.
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./ProductDetail.css";
import { API_URL } from "../../config";

function ProductDetail({addToCart, user}) {
    const { id } = useParams();
    const [toy, setToy] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchToy() {
            try{
                const responce = await fetch(`${API_URL}/api/toys/${id}`);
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

    function handleAddToCart(){
        if(!user){
            navigate('/signin', {
                state: {
                    message: 'Please sign in to add toys to your cart',
                    from: `/product/${id}`,
                },
            });
        }
        addToCart(toy)
    }
    return (
        <div className="productdetail-container">
            <div className="product-details">
                <img src={toy.image} alt={toy.name}/>
                <div className="product-details-info">
                   <h2>{toy.name}</h2>
                   <p>{toy.description}</p>
                   <p>Price: ${toy.price}</p>
                   <button onClick={handleAddToCart} disabled= {toy.stock === 0}> Add To Cart</button>
                   {toy.stock === 0 && (
                    <p className="out-of-stock-msg">Sorry! This item is out of stock.</p>
                   )}
                </div>
            </div>
        </div>
    )
}
export default ProductDetail;