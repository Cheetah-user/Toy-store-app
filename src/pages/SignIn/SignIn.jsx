import { Link, useNavigate } from "react-router-dom";
import "./SignIn.css";
import { useState } from "react";

function SignIn({setUser}) {
    const [isUsername, setIsUsername] = useState('');
    const [isPassword, setIsPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e){
      e.preventDefault();
      try{
        const response = await fetch('http://localhost:5001/api/signin', {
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
            setUser(data);
            navigate('/');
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