
import Image from 'next/image';
import '@/styles/register_style.css'; 
import logo from'@/assets/icons/logo.png'; 
import  slika from '@/assets/register_image.png'; 


const RegisterPage = () => {
    return (
        <div className="container">
            <div className="form-section">
                <div className="logo">
                    <Image src={logo} alt="Logo" className="logo-img" />
                </div>

                <h1 className="welcome-text">Get started</h1>
                <p className="subtext">Welcome to Visit Tuzla - Let’s create your account</p>
                
                <hr className="divider" />

                <form>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="Name" className="input-field" />
                    
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="Email" className="input-field" />
                    
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Password" className="input-field" />
                    
                    <label htmlFor="confirm-password">Re-enter Password</label>
                    <input type="password" id="confirm-password" name="confirm-password" placeholder="Re-enter password" className="input-field" />
                    
                    <button type="submit" className="submit-button">Register</button>
                </form>

                <div className="register-text">
                    <p className="p2">Already have an account? <a href="login.html" className="login-link">Login</a></p>
                </div>
            </div>

            <div className="image-section">
                <Image src={slika} alt="Description Image" className="rounded-image" />
            </div>
        </div>
    );
}

export default RegisterPage;