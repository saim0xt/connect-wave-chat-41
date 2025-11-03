import { Card, CardContent } from '@/components/ui/card';
import { Package, TrendingDown, DollarSign, Bell } from 'lucide-react';

interface StatsCardsProps {
  items: any[];
}

export function StatsCards({ items }: StatsCardsProps) {
  const totalItems = items.length;
  const itemsWithDiscounts = items.filter(item => item.discount_percentage && item.discount_percentage > 0).length;
  const totalSavings = items.reduce((sum, item) => {
    if (item.original_price && item.current_price < item.original_price) {
      return sum + (item.original_price - item.current_price);
    }
    return sum;
  }, 0);
  const avgDiscount = itemsWithDiscounts > 0
    ? items.reduce((sum, item) => sum + (item.discount_percentage || 0), 0) / itemsWithDiscounts
    : 0;

  const stats = [
    {
      title: 'Tracked Items',
      value: totalItems,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Items on Sale',
      value: itemsWithDiscounts,
      icon: TrendingDown,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total Savings',
      value: `$${totalSavings.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Avg Discount',
      value: `${avgDiscount.toFixed(1)}%`,
      icon: Bell,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
