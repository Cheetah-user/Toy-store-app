import CheckoutForm from "../../components/CheckoutForm/CheckoutForm";
import CartTotal from "../../components/CartTotal/CartTotal";
import { Navigate } from "react-router-dom";

function Checkout({cart, clearCart, user}) {
    if(!user){
      return <Navigate to="/signin" state={{message: 'Please sign in to proceed to checkout'}}/>;
    }
    return (
        <div className="checkout-details-page">
            <div className="grid-cart-checkout-details">
                <CheckoutForm cart={cart} clearCart={clearCart} user={user}/>
                <CartTotal cart={cart}>
                    <button type="submit" form="checkout-form">Complete Order</button>
                </CartTotal>
            </div>

        </div>
    )
}
export default Checkout;
