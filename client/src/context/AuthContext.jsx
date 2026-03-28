
import React from 'react'
// export const AuthContext =  React.createContext();
import api from '../utils/axios';

export const AuthContext =  React.createContext();
export const useAuth = () => React.useContext(AuthContext);

export const AuthProvider =  ({ children }) => {
    const [user, setUser] = React.useState(null);
    const [loading, setLoading] =  React.useState(true);

    React.useEffect(()=>{

        const token = localStorage.getItem('token');        
        const storedUser = localStorage.getItem('user');
        if(storedUser && token){
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);

    },[])


    const login = async (email, password) => {
        try {
            const {data} = await api.post('/auth/login', {email, password});
            setUser(data)
            localStorage.setItem("user", JSON.stringify(data));
            localStorage.setItem("token", data.token );
            return data
        } catch (error) {
            console.error('login failed',error);
            throw error;
        }
       
    }

    const register = async (name, email, password) => {
        try {
            const { data } = await api.post('/auth/register', { name, email, password });
            return data; // Returns { message, email }
        } catch (error) {
            throw error.response?.data?.message || 'Registration failed';
        }
    };

    const verifyOTP = async (email, otp) => {
        try { 
            const { data } = await api.post('/auth/verify-otp', { email, otp });
            setUser(data);
            localStorage.setItem('user', JSON.stringify(data));
            localStorage.setItem('token', data.token);
            return data;
        } catch (error) {
            throw error.response?.data?.message || 'OTP verification failed';
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };


    return (
        <AuthContext.Provider value={{user , loading , login, logout, verifyOTP , register}}> 
            {children}
        </AuthContext.Provider>
    )

}

