import { useAuth } from  './context/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    // 👇 Don't redirect yet — still reading localStorage
    if (loading) {
        return (
        <div>Loading...</div>
       )
    }

    // 👇 Auth check done, now decide
    if (!user) {
        return (
            <Navigate to="/login" replace />
        )

    }

    return children;
};

export default ProtectedRoute;