import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Activity,
    BellRing,
    BrainCircuit,
    ShieldAlert,
    Users,
    FileText,
    LineChart,
    Settings as SettingsIcon,
    X
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

const Sidebar = ({ open, onClose }: SidebarProps) => {
    const location = useLocation();

    const links = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Monitoring', path: '/monitoring', icon: Activity },
        { name: 'Alerts', path: '/alerts', icon: BellRing },
        { name: 'Predictions', path: '/predictions', icon: BrainCircuit },
        { name: 'Emergency Resources', path: '/emergency-resources', icon: ShieldAlert },
        { name: 'Community', path: '/community', icon: Users },
        { name: 'Reports', path: '/reports', icon: FileText },
        { name: 'Analytics', path: '/analytics', icon: LineChart },
        { name: 'Settings', path: '/settings', icon: SettingsIcon },
    ];

    return (
        <>
            <div
                className={twMerge(
                    'fixed inset-0 z-40 bg-gray-600 bg-opacity-75 transition-opacity md:hidden',
                    open ? 'opacity-100' : 'opacity-0 pointer-events-none'
                )}
                onClick={onClose}
            />
            <div
                className={twMerge(
                    'fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform ease-in-out duration-300 md:translate-x-0 md:static md:inset-0',
                    open ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                <div className="h-full flex flex-col pt-5 pb-4 overflow-y-auto">
                    <div className="flex items-center justify-between px-4 md:hidden">
                        <span className="text-xl font-bold text-primary">Menu</span>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700 bg-gray-50 p-2 rounded-md"
                        >
                            <X size={20} />
                        </button>
                    </div>
                    <nav className="mt-5 px-2 space-y-1 flex-1">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => {
                                    if (open) onClose();
                                }}
                                className={clsx(
                                    'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors',
                                    location.pathname === link.path
                                        ? 'bg-blue-50 text-primary'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                )}
                            >
                                <link.icon
                                    className={clsx(
                                        'mr-3 flex-shrink-0 h-5 w-5',
                                        location.pathname === link.path ? 'text-primary' : 'text-gray-400 group-hover:text-gray-500'
                                    )}
                                    aria-hidden="true"
                                />
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
