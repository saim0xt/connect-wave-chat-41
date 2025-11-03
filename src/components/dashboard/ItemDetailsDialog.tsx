import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { itemsAPI } from '@/lib/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, ExternalLink, Calendar, DollarSign, Target, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

interface ItemDetailsDialogProps {
  itemId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ItemDetailsDialog({ itemId, open, onOpenChange }: ItemDetailsDialogProps) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (open && itemId) {
      loadItemDetails();
    }
  }, [open, itemId]);

  const loadItemDetails = async () => {
    try {
      setLoading(true);
      const response = await itemsAPI.getById(itemId);
      setData(response.data);
    } catch (error) {
      console.error('Failed to load item details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !data) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  const { item, priceHistory, prediction, discountAnalysis } = data;

  // Format price history for chart
  const chartData = priceHistory.map((point: any) => ({
    date: format(new Date(point.date), 'MMM dd'),
    price: parseFloat(point.price),
  }));

  const minPrice = Math.min(...priceHistory.map((p: any) => parseFloat(p.price)));
  const maxPrice = Math.max(...priceHistory.map((p: any) => parseFloat(p.price)));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{item.product_name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Product Image and Current Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {item.product_image_url && (
              <div className="rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={item.product_image_url}
                  alt={item.product_name}
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Price</p>
                <p className="text-4xl font-bold text-blue-600">${item.current_price}</p>
                {item.original_price && item.original_price !== item.current_price && (
                  <p className="text-lg text-muted-foreground line-through">
                    ${item.original_price}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Lowest Price</p>
                  <p className="text-xl font-bold text-green-600">${minPrice.toFixed(2)}</p>
                </div>
                <div className="p-3 bg-red-50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Highest Price</p>
                  <p className="text-xl font-bold text-red-600">${maxPrice.toFixed(2)}</p>
                </div>
              </div>

              <Button className="w-full" onClick={() => window.open(item.url, '_blank')}>
                <ExternalLink className="mr-2 h-4 w-4" />
                View Product
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="history" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="history">Price History</TabsTrigger>
              <TabsTrigger value="prediction">AI Prediction</TabsTrigger>
              <TabsTrigger value="analysis">Deal Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="history" className="space-y-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#2563eb"
                      strokeWidth={2}
                      dot={{ fill: '#2563eb' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Calendar className="h-5 w-5 mx-auto mb-2 text-blue-600" />
                  <p className="text-xs text-muted-foreground">Tracking Since</p>
                  <p className="font-semibold">{format(new Date(item.created_at), 'MMM dd, yyyy')}</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <TrendingDown className="h-5 w-5 mx-auto mb-2 text-green-600" />
                  <p className="text-xs text-muted-foreground">Price Drop</p>
                  <p className="font-semibold text-green-600">
                    {item.discount_percentage ? `${item.discount_percentage.toFixed(0)}%` : 'N/A'}
                  </p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <DollarSign className="h-5 w-5 mx-auto mb-2 text-purple-600" />
                  <p className="text-xs text-muted-foreground">Avg Price</p>
                  <p className="font-semibold">
                    ${((minPrice + maxPrice) / 2).toFixed(2)}
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="prediction" className="space-y-4">
              <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold">AI Price Prediction</h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Predicted Price (7 days)</p>
                    <p className="text-3xl font-bold text-blue-600">
                      ${prediction.predicted_price.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Confidence</p>
                    <p className="text-3xl font-bold text-indigo-600">
                      {(prediction.confidence_score * 100).toFixed(0)}%
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white rounded">
                    <span className="text-sm">Recommendation</span>
                    <Badge
                      variant={
                        prediction.recommendation === 'buy_now'
                          ? 'default'
                          : prediction.recommendation === 'wait'
                          ? 'secondary'
                          : 'outline'
                      }
                    >
                      {prediction.recommendation.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded">
                    <span className="text-sm">Price Trend</span>
                    <span className="font-semibold capitalize">{prediction.factors.trend}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded">
                    <span className="text-sm">Volatility</span>
                    <span className="font-semibold">${prediction.factors.volatility.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="analysis" className="space-y-4">
              <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="h-5 w-5 text-purple-600" />
                  <h3 className="font-semibold">Deal Authenticity Analysis</h3>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Authenticity Score</span>
                    <span className="text-2xl font-bold text-purple-600">
                      {(discountAnalysis.authenticity_score * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full transition-all"
                      style={{ width: `${discountAnalysis.authenticity_score * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="p-4 bg-white rounded-lg">
                    <p className="text-sm font-medium mb-1">
                      {discountAnalysis.is_genuine ? '✓ Genuine Deal' : '⚠ Questionable Deal'}
                    </p>
                    <p className="text-sm text-muted-foreground">{discountAnalysis.reason}</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
