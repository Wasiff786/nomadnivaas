import React, { useState, useEffect } from 'react';
import { useTravel } from '../contexts/TravelContext';
import { User, Mail, Heart, Calendar, Loader2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../config/firebase';

interface Booking {
    id: string;
    packageTitle: string;
    travelDate: string;
    travelers: number;
    totalAmount: number;
    status: string;
    createdAt: any;
}

const Profile: React.FC = () => {
    const { user, packages } = useTravel();
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState<'details' | 'bookings' | 'wishlist'>('details');
    const [myBookings, setMyBookings] = useState<Booking[]>([]);
    const [loadingBookings, setLoadingBookings] = useState(false);

    // Handle URL tab query param
    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab === 'wishlist') setActiveTab('wishlist');
        else if (tab === 'bookings') setActiveTab('bookings');
    }, [searchParams]);

    // Fetch user bookings from Firestore
    useEffect(() => {
        const fetchBookings = async () => {
            if (!user.email) return;
            setLoadingBookings(true);
            try {
                const bookingsRef = collection(db, 'bookings');
                const q = query(
                    bookingsRef,
                    where('customerEmail', '==', user.email)
                );
                const snapshot = await getDocs(q);
                const bookingsData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })) as Booking[];
                // Sort by createdAt if available
                bookingsData.sort((a, b) => {
                    if (a.createdAt && b.createdAt) {
                        return b.createdAt.seconds - a.createdAt.seconds;
                    }
                    return 0;
                });
                setMyBookings(bookingsData);
            } catch (error) {
                console.error('Error fetching bookings:', error);
            } finally {
                setLoadingBookings(false);
            }
        };
        fetchBookings();
    }, [user.email]);

    const wishlistItems = packages.filter(p => user.wishlist.includes(p.id));

    if (!user.isAuthenticated) {
        return (
            <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl text-center max-w-md w-full">
                    <User size={48} className="mx-auto text-gray-400 mb-4" />
                    <h2 className="text-2xl font-bold mb-2 dark:text-white">Please Log In</h2>
                    <p className="text-gray-500 mb-6 font-body">Access your profile, bookings, and wishlist.</p>
                    <Link to="/" className="inline-block bg-brand-purple text-white px-6 py-3 rounded-full font-bold hover:bg-brand-black transition-colors">
                        Go Home to Log In
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 max-w-5xl">
                <h1 className="text-3xl font-display font-bold mb-8 text-brand-black dark:text-white">My Profile</h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Sidebar */}
                    <div className="md:col-span-1">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm sticky top-24 border border-gray-100 dark:border-gray-700">
                            <div className="flex flex-col items-center mb-6">
                                <div className="w-20 h-20 bg-brand-purple text-white rounded-full flex items-center justify-center text-3xl font-bold mb-3">
                                    {user.name.charAt(0)}
                                </div>
                                <h3 className="font-bold text-lg dark:text-white">{user.name}</h3>
                                <p className="text-sm text-gray-500">{user.email}</p>
                            </div>

                            <nav className="space-y-2">
                                <button
                                    onClick={() => setActiveTab('details')}
                                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center transition-colors ${activeTab === 'details' ? 'bg-brand-purple text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                                >
                                    <User size={18} className="mr-3" /> Personal Details
                                </button>
                                <button
                                    onClick={() => setActiveTab('bookings')}
                                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center transition-colors ${activeTab === 'bookings' ? 'bg-brand-purple text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                                >
                                    <Calendar size={18} className="mr-3" /> My Bookings
                                </button>
                                <button
                                    onClick={() => setActiveTab('wishlist')}
                                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center transition-colors ${activeTab === 'wishlist' ? 'bg-brand-purple text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                                >
                                    <Heart size={18} className="mr-3" /> Wishlist ({user.wishlist.length})
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="md:col-span-3">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 min-h-[400px]">
                            {activeTab === 'details' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fade-in">
                                    <h2 className="text-2xl font-bold mb-6 flex items-center dark:text-white">
                                        <User className="mr-2 text-brand-purple" /> Personal Details
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-500 mb-1">Full Name</label>
                                            <input type="text" value={user.name} disabled className="w-full bg-gray-50 dark:bg-gray-700 dark:text-white px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-500 mb-1">Email Address</label>
                                            <input type="email" value={user.email} disabled className="w-full bg-gray-50 dark:bg-gray-700 dark:text-white px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600" />
                                        </div>
                                    </div>
                                    <div className="mt-8 p-4 bg-brand-yellow/10 rounded-xl border border-brand-yellow/20">
                                        <p className="text-brand-black dark:text-white text-sm">
                                            <strong>Note:</strong> Profile details are managed via Google Account. To update them, please change settings in your Google Account.
                                        </p>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === 'bookings' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fade-in">
                                    <h2 className="text-2xl font-bold mb-6 flex items-center dark:text-white">
                                        <Calendar className="mr-2 text-brand-purple" /> My Bookings
                                    </h2>
                                    {loadingBookings ? (
                                        <div className="text-center py-12">
                                            <Loader2 className="animate-spin mx-auto text-brand-purple mb-3" size={32} />
                                            <p className="text-gray-500">Loading your bookings...</p>
                                        </div>
                                    ) : myBookings.length > 0 ? (
                                        <div className="space-y-4">
                                            {myBookings.map(booking => (
                                                <div key={booking.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:shadow-md transition-shadow">
                                                    <div>
                                                        <h4 className="font-bold text-lg dark:text-white">{booking.packageTitle}</h4>
                                                        <p className="text-sm text-gray-500">Travel Date: {booking.travelDate}</p>
                                                        <p className="text-xs text-gray-400 mt-1">Travelers: {booking.travelers} | Ref: {booking.id.slice(0, 8)}</p>
                                                    </div>
                                                    <div className="mt-3 sm:mt-0 text-right">
                                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                            }`}>
                                                            {booking.status || 'Pending'}
                                                        </span>
                                                        <p className="font-bold text-brand-black dark:text-white">₹{booking.totalAmount?.toLocaleString() || 'N/A'}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <p className="text-gray-500">No bookings found.</p>
                                            <Link to="/" className="text-brand-purple font-bold hover:underline mt-2 inline-block">Explore Packages</Link>
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {activeTab === 'wishlist' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fade-in">
                                    <h2 className="text-2xl font-bold mb-6 flex items-center dark:text-white">
                                        <Heart className="mr-2 text-brand-purple" /> My Wishlist
                                    </h2>
                                    {wishlistItems.length > 0 ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {wishlistItems.map(pkg => (
                                                <Link key={pkg.id} to={`/package/${pkg.id}`} className="block border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group">
                                                    <div className="h-40 bg-gray-200 relative">
                                                        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                                                        <div className="absolute top-2 right-2 bg-brand-purple text-white text-xs px-2 py-1 rounded-md font-bold">
                                                            {pkg.durationDays} Days
                                                        </div>
                                                    </div>
                                                    <div className="p-4 bg-white dark:bg-gray-800">
                                                        <h4 className="font-bold text-brand-black dark:text-white truncate group-hover:text-brand-purple transition-colors">{pkg.title}</h4>
                                                        <p className="text-sm text-gray-500 mb-2">{pkg.region}</p>
                                                        <p className="text-brand-black dark:text-white font-bold">₹{pkg.priceBase.toLocaleString()}</p>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <Heart className="mx-auto text-gray-300 mb-3" size={48} />
                                            <p className="text-gray-500">Your wishlist is empty.</p>
                                            <Link to="/" className="text-brand-purple font-bold hover:underline mt-2 inline-block">Start Exploring</Link>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
