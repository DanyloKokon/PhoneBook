import { useDispatch, useSelector } from "react-redux";
import { addNewUser } from "../redux/users";
import { useState } from "react";

function SingUp() {
    const [userName, setUserName] = useState('');
    const [userEmail, setEmail] = useState('');
    const [userPassword, setUserPassword] = useState('');
    const { status } = useSelector((state) => state.user);
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();

        const newUser = {
            name: userName,
            email: userEmail,
            password: userPassword,
        };

        dispatch(addNewUser(newUser));

        setUserName('');
        setEmail('');
        setUserPassword('');
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                />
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