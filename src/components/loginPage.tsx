
import Image from 'next/image';
import '@/styles/register_style.css'; 
import logo from'@/assets/icons/logo.png'; 
import  slika from '@/assets/login_image.png'; 


const LoginPage = () => {
    return (
        <div className="container">
            <div className="form-section">
                <div className="logo">
                    <Image src={logo} alt="Logo" className="logo-img" />
                </div>

                <h1 className="welcome-text">Welcome back</h1>
                <p className="subtext">Welcome to Visit Tuzla - Let’s log you in</p>
                
                <hr className="divider" />

                <form>
                    
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="Email" className="input-field" />
                    
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Password" className="input-field" />
                    
                    <button type="submit" className="submit-button">Login</button>
                </form>

                <div className="register-text">
                    <p className="p2">Don't have an account? <a href="login.html" className="login-link">Register</a></p>
                </div>
            </div>

            <div className="image-section">
                <Image src={slika} alt="Description Image" className="rounded-image" />
            </div>
        </div>
    );
}

export default LoginPage;