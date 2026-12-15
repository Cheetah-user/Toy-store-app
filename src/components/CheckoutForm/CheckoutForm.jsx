import "./CheckoutForm.css";
import { useState, useEffect } from "react";
import { API_URL } from "../../config";

function CheckoutForm({clearCart, cart, user}) {
    const [isAddress, setIsAddress] = useState('');
    const [isCountry, setIsCountry] = useState('');
    const [isZip, setIsZip] = useState('');
    const [isPayment, setIsPayment] = useState('Credit Card');
    const [orderSubmitted, setOrderSubmitted] = useState(false);
    const [error, setError] = useState('');
    
    const totalPrice = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    async function handleOrder(e){
      e.preventDefault();
      if(cart.length === 0) return;
      try{
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/api/checkout`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${token}`,},
            body: JSON.stringify({
                user_id: user.id,
                address: isAddress,
                country: isCountry,
                zip: isZip,
                order_method: isPayment,
                total_price: totalPrice,
                cart: cart
            }),
        });
        const data = await response.json();
        if(!response.ok){
            setError(data.error || 'Could not connect to server');
            return;
        }else{
            clearCart();
            setOrderSubmitted(true);
        }
      }catch(err){

      }
    }

    /*To help fill in the mailing info provided by user in previous session so they don't have to write it again */
    useEffect(() => {
        if(!user) return;
        
        async function fetchLatestAddress() {
            try{
                const token = localStorage.getItem('token');
                const response = await fetch(`${API_URL}/api/checkout/latest/${user.id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });
                if(!response.ok) return;
                const data = await response.json();
                if(data){
                    setIsAddress(data.address || '');
                    setIsCountry(data.country || '');
                    setIsZip(data.zip || '');
                }
            }catch(err){
              console.error(err);
            }
        }
        fetchLatestAddress();
    }, [user]);


    return (
        <div className="checkout-form-container">
            <h2>Mailing Details:</h2>
            <form id="checkout-form" onSubmit={handleOrder}>
                <input value={isAddress} onChange={(e) => setIsAddress(e.target.value)} type="text" placeholder="Address" required/>
                <input value={isCountry} onChange={(e) => setIsCountry(e.target.value)} type="text" placeholder="Country" required/>
                <input value={isZip} onChange={(e) => setIsZip(e.target.value)} type="text" placeholder="ZIP Code" required/>
                <select value={isPayment} onChange={(e) => setIsPayment(e.target.value)} className="payment-method" required>
                    <option>Credit Card</option>
                    <option>Cookies</option>
                    <option>Cash</option>
                </select>
                {error && <p className="error-msg">{error}</p>}
            </form>
            {orderSubmitted && <p>Thank you! Your order has been placed.</p>}
        </div>
    )
}

export default CheckoutForm;
