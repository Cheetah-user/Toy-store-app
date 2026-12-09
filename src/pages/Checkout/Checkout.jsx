import CheckoutForm from "../../components/CheckoutForm/CheckoutForm";
import CartTotal from "../../components/CartTotal/CartTotal";
import { Navigate } from "react-router-dom";

function Checkout({cart, clearCart, user}) {
    if(!user){
      return <Navigate to="/signin" 
      state={{
        message: 'Please sign in to proceed to checkout',
        from: `/checkout`,
      }}
      />;
    }
    return (
        <div className="checkout-details-page">
            <div className="grid-cart-checkout-details">
                <CheckoutForm cart={cart} clearCart={clearCart} user={user}/>
                <CartTotal cart={cart}>
                    <button type="submit" form="checkout-form" disabled={cart.length === 0}>Complete Order</button>
                    {cart.length === 0 && ( <p>Your Cart is empty</p>)}
                </CartTotal>
            </div>

        </div>
    )
}
export default Checkout;
