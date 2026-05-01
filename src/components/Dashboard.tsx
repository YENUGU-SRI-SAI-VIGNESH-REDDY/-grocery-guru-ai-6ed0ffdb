import { UserProfile } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ShoppingCart, TrendingDown, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard({ profile }: { profile: UserProfile | null }) {
  const stats = [
    { label: 'Weekly Budget', value: `₹${profile?.budget || 0}`, icon: <Target className="text-blue-500" /> },
    { label: 'Savings this Month', value: '₹450', icon: <TrendingDown className="text-green-500" /> },
    { label: 'Next Grocery Run', value: 'In 3 days', icon: <ShoppingCart className="text-orange-500" /> },
    { label: 'AI Optimization', value: '12% Better', icon: <Zap className="text-yellow-500" /> },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Welcome, {profile?.displayName?.split(' ')[0]}! 🍎</h2>
        <p className="text-muted-foreground">Here's your grocery outlook for this week.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-sm bg-white/60 backdrop-blur-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                <div className="p-2 bg-slate-50 rounded-lg">{stat.icon}</div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="bg-brand text-white">
            <CardTitle>Recent Lists</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {['Weekly Essentials', 'Gym Prep Diet', 'Hostel Budget List'].map((name) => (
                <div key={name} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
                  <div>
                    <p className="font-semibold">{name}</p>
                    <p className="text-xs text-muted-foreground">Last updated 2 days ago</p>
                  </div>
                  <div className="text-sm font-bold text-brand">View</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Quick Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
              <Zap className="text-blue-500 shrink-0" size={20} />
              <p className="text-sm text-blue-800">
                Rice prices are 15% lower at <b>Local Kirana</b> today compared to BigBasket.
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-xl border border-green-100 flex gap-3">
              <TrendingDown className="text-green-500 shrink-0" size={20} />
              <p className="text-sm text-green-800">
                You've stayed <b>₹200 under budget</b> this week! Nice work!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
