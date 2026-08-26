import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/users";
import { useState } from "react";

function SingUp() {
  
    const [userEmail, setEmail] = useState('');
    const [userPassword, setUserPassword] = useState('');
    const { status } = useSelector((state) => state.user);
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();

        const newUser = {
            
            email: userEmail,
            password: userPassword,
        };

        dispatch(loginUser(newUser));

        
        setEmail('');
        setUserPassword('');
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={userEmail}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={userPassword}
                    onChange={(e) => setUserPassword(e.target.value)}
                    required
                />
                <button type="submit" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Signing up...' : 'Sign up'}
                </button>
            </form>
        </>
    );
}

export default SingUp;