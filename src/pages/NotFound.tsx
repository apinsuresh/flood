import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="text-center max-w-md w-full bg-white p-10 rounded-2xl shadow-xl shadow-primary/5 border border-gray-100">
                <ShieldAlert className="mx-auto text-primary mb-6" size={64} />
                <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">404</h1>
                <h2 className="text-xl font-bold text-gray-700 mb-6">Page Not Found</h2>
                <p className="text-gray-500 mb-8 font-medium">
                    The operation corridor you are trying to reach doesn't exist or has been relocated.
                </p>
                <Link to="/" className="btn-primary inline-flex justify-center w-full text-base">
                    Return to Dashboard
                </Link>
            </div>
        </div>
    );
};
export default NotFound;
