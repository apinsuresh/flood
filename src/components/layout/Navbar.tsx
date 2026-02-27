import { Link, useLocation } from 'react-router-dom';
import { Menu, Bell, User, Waves } from 'lucide-react';
import { clsx } from 'clsx';

interface NavbarProps {
    onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
    const location = useLocation();

    const navLinks = [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Monitoring', path: '/monitoring' },
        { name: 'Alerts', path: '/alerts' },
        { name: 'Community', path: '/community' },
    ];

    return (
        <nav className="bg-primary text-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <button
                            onClick={onMenuClick}
                            className="p-2 rounded-md hover:bg-blue-800 transition-colors md:hidden focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="flex-shrink-0 flex items-center ml-4 md:ml-0">
                            <Link to="/" className="flex items-center gap-2">
                                <Waves size={28} className="text-blue-300" />
                                <span className="font-bold text-xl tracking-tight hidden sm:block">FloodMatrix</span>
                            </Link>
                        </div>
                        <div className="hidden md:ml-8 md:flex md:space-x-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={clsx(
                                        'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                                        location.pathname === link.path
                                            ? 'bg-blue-800 text-white'
                                            : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-blue-100 hover:text-white hover:bg-blue-800 rounded-full transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full bg-alert ring-2 ring-primary" />
                        </button>
                        <Link
                            to="/profile"
                            className="flex items-center gap-2 text-sm font-medium text-blue-100 hover:text-white px-3 py-2 rounded-md hover:bg-blue-800 transition-colors"
                        >
                            <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center border border-blue-600">
                                <User size={16} />
                            </div>
                            <span className="hidden sm:block">Jane Doe</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
