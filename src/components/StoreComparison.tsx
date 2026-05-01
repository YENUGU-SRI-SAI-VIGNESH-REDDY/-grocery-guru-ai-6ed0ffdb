import { UserProfile } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { ShoppingCart, ExternalLink, MapPin, Store } from 'lucide-react';
import { Button } from './ui/button';

export default function StoreComparison({ profile }: { profile: UserProfile | null }) {
  const comparisonData = [
    { 
      item: 'Basmati Rice (5kg)', 
      amazon: 450, 
      bigbasket: 480, 
      flipkart: 465, 
      kirana: 440,
      best: 'kirana' 
    },
    { 
      item: 'Cooking Oil (2L)', 
      amazon: 290, 
      bigbasket: 310, 
      flipkart: 285, 
      kirana: 300,
      best: 'flipkart' 
    },
    { 
      item: 'Detergent Powder (4kg)', 
      amazon: 550, 
      bigbasket: 580, 
      flipkart: 560, 
      kirana: 575,
      best: 'amazon' 
    },
    { 
      item: 'Milk (Pack of 6)', 
      amazon: 200, 
      bigbasket: 195, 
      flipkart: 210, 
      kirana: 190,
      best: 'kirana' 
    }
  ];

  const stores = [
    { name: 'Amazon Fresh', icon: <ShoppingCart className="text-orange-500" />, type: 'Online' },
    { name: 'BigBasket', icon: <Store className="text-green-500" />, type: 'Online' },
    { name: 'Flipkart Grocery', icon: <ShoppingCart className="text-blue-500" />, type: 'Online' },
    { name: 'Local Kirana', icon: <MapPin className="text-red-500" />, type: 'Physical' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Price Optimizer</h2>
          <p className="text-muted-foreground">We scanned 12 stores to find these deals.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Quick Comparison Matrix</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Item</TableHead>
                  <TableHead>Amazon</TableHead>
                  <TableHead>BigBasket</TableHead>
                  <TableHead>Flipkart</TableHead>
                  <TableHead>Local Kirana</TableHead>
                  <TableHead className="text-right">Best Choice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((row) => (
                  <TableRow key={row.item}>
                    <TableCell className="font-semibold">{row.item}</TableCell>
                    <TableCell className={row.best === 'amazon' ? 'text-green-600 font-bold' : ''}>₹{row.amazon}</TableCell>
                    <TableCell className={row.best === 'bigbasket' ? 'text-green-600 font-bold' : ''}>₹{row.bigbasket}</TableCell>
                    <TableCell className={row.best === 'flipkart' ? 'text-green-600 font-bold' : ''}>₹{row.flipkart}</TableCell>
                    <TableCell className={row.best === 'kirana' ? 'text-green-600 font-bold' : ''}>₹{row.kirana}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={row.best === 'kirana' ? 'outline' : 'secondary'} className="capitalize">
                        {row.best}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stores.map((store) => (
            <Card key={store.name} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-slate-50 rounded-lg">{store.icon}</div>
                  <div>
                    <p className="font-bold">{store.name}</p>
                    <p className="text-xs text-muted-foreground">{store.type}</p>
                  </div>
                </div>
                <div className="text-xs text-brand font-bold mb-4 flex items-center gap-1">
                  <ExternalLink size={12} /> View Catalog
                </div>
                <Button variant="outline" className="w-full text-xs h-8 rounded-lg">Check Nearby</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-none shadow-lg bg-brand/5 border-2 border-brand/20">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-brand mb-2">Maximum Optimization Found!</h3>
            <p className="text-slate-600 mb-6">
              By splitting your order between <b>Amazon</b> and <b>Local Kirana</b>, you can save <b>₹145</b> this week.
            </p>
            <Button size="lg" className="rounded-xl shadow-xl shadow-brand/20">Apply Split Strategy</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
