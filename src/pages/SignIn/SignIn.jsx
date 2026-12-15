import { Link, useNavigate, useLocation } from "react-router-dom";
import "./SignIn.css";
import { useState } from "react";
import { API_URL } from "../../config";

function SignIn({setUser}) {
    const [isUsername, setIsUsername] = useState('');
    const [isPassword, setIsPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    /*To return user to page they where looking at before having to sign in */
    const from = location.state?.from || '/';

    /*To display the message in ProductDetails and Checkout when user is redirected to sign in page*/
    const redirectMessage = location.state?.message;

    async function handleSubmit(e){
      e.preventDefault();
      try{
        const response = await fetch(`${API_URL}/api/signin`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                username: isUsername,
                password: isPassword
            }),
        });
        const data = await response.json();
        if(!response.ok){
            setError(data.error || 'Invalid username or password');
            return; 
        }else{
            //Saves authentication token inside user's local storage
            localStorage.setItem('token', data.token);
            setUser(data.user);
            navigate(from);
        }
      }catch(err){
        console.error(err);
        setError('Could not connect to server');
      }
    }
    return (
        <div className="sign-in-container">
            <div className="auth-card">
                <h2>The Toy Store</h2>
                {redirectMessage && <p className="info-msg">{redirectMessage}</p>}
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Username" value={isUsername} onChange={(e) => setIsUsername(e.target.value)}/>
                    <input type="password" placeholder="Password" value={isPassword} onChange={(e) => setIsPassword(e.target.value)}/>
                    <button type="submit">Sign in</button>
                    {error && <p className="error-msg">{error}</p>}
                    <p className="sign-up-option">Don't have an account? <Link to="/signup">Sign up here!</Link></p>
                </form>
            </div>
        </div>
    )
}
export default SignIn; 