/**
 * Fully Cleaned - No Missing UI Dependencies
 */

import React, { useState, useEffect } from 'react';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { UserProfile } from './types';

import { Toaster } from 'sonner';

import { 
  ShoppingBasket, 
  LayoutDashboard, 
  ScanBarcode, 
  BarChart3,
  ShoppingCart,
  Zap
} from 'lucide-react';

import { motion, AnimatePresence } from 'framer-motion';

// Components
import Dashboard from './components/Dashboard';
import GroceryPlanner from './components/GroceryPlanner';
import StoreComparison from './components/StoreComparison';
import BarcodeScanner from './components/BarcodeScanner';
import SpendingAnalytics from './components/SpendingAnalytics';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);

      if (u) {
        const docRef = doc(db, 'users', u.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          const newProfile: UserProfile = {
            uid: u.uid,
            email: u.email || '',
            displayName: u.displayName || '',
            budget: 2000,
            dietType: 'general',
            familySize: 1
          };

          await setDoc(docRef, newProfile);
          setProfile(newProfile);
        }
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  // Loading Screen
  if (loading) {
   return (
      <div className="flex items-center justify-center h-screen bg-green-50">;
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          >
            <ShoppingBasket className="w-12 h-12 text-green-600" />
          </motion.div>
      </div>
    );
  }

  // Login Screen
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-green-50 p-6 text-center">
        <div className="max-w-md">
          <div className="mb-8 flex justify-center">
            <div className="p-4 bg-green-600 rounded-xl">
              <ShoppingBasket className="w-16 h-16 text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-4">
            Smart Grocery Planner
          </h1>

          <p className="mb-6 text-gray-600">
            Plan meals, optimize budget, and compare prices.
          </p>

          <button
            onClick={handleLogin}
            className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Login with Google
          </button>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard profile={profile} />;
      case 'planner': return <GroceryPlanner profile={profile} />;
      case 'prices': return <StoreComparison profile={profile} />;
      case 'scan': return <BarcodeScanner profile={profile} />;
      case 'stats': return <SpendingAnalytics profile={profile} />;
      default: return <Dashboard profile={profile} />;
    }
  };

  return (
    <div className="min-h-screen bg-green-50 pb-20 md:pb-0">

      <Toaster position="top-center" />

      {/* Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-white border-r h-screen fixed p-6">
        <div className="flex items-center gap-3 mb-10">
          <ShoppingBasket className="w-8 h-8 text-green-600" />
          <span className="text-xl font-bold">SmartGro</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavButton active={activeTab === 'dashboard'} icon={<LayoutDashboard />} label="Dashboard" onClick={() => setActiveTab('dashboard')} />
          <NavButton active={activeTab === 'planner'} icon={<Zap />} label="AI Planner" onClick={() => setActiveTab('planner')} />
          <NavButton active={activeTab === 'prices'} icon={<ShoppingCart />} label="Price Logic" onClick={() => setActiveTab('prices')} />
          <NavButton active={activeTab === 'scan'} icon={<ScanBarcode />} label="Scanner" onClick={() => setActiveTab('scan')} />
          <NavButton active={activeTab === 'stats'} icon={<BarChart3 />} label="Analytics" onClick={() => setActiveTab('stats')} />
        </nav>

        <button
          onClick={() => auth.signOut()}
          className="mt-6 px-4 py-2 border rounded-md"
        >
          Logout
        </button>
      </div>

      {/* Main */}
      <main className="md:ml-64 p-4 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
        active ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {React.cloneElement(icon, { size: 20 })}
      <span>{label}</span>
    </button>
  );
}