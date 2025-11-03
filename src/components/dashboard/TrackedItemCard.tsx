import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { itemsAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { ExternalLink, MoreVertical, RefreshCw, Trash2, TrendingDown, TrendingUp, AlertCircle } from 'lucide-react';
import { ItemDetailsDialog } from './ItemDetailsDialog';

interface TrackedItemCardProps {
  item: any;
  onDeleted: (itemId: string) => void;
  onRefresh: () => void;
}

export function TrackedItemCard({ item, onDeleted, onRefresh }: TrackedItemCardProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const handleRefresh = async () => {
    setLoading(true);
    try {
      await itemsAPI.refresh(item.id);
      toast({
        title: 'Price updated',
        description: 'The latest price has been fetched',
      });
      onRefresh();
    } catch (error) {
      toast({
        title: 'Refresh failed',
        description: 'Could not update the price',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await itemsAPI.delete(item.id);
      onDeleted(item.id);
    } catch (error) {
      toast({
        title: 'Delete failed',
        description: 'Could not remove the item',
        variant: 'destructive',
      });
    }
  };

  const priceChange = item.original_price
    ? ((item.current_price - item.original_price) / item.original_price) * 100
    : 0;

  return (
    <>
      <Card className="group hover:shadow-xl transition-all duration-300 border-none shadow-lg overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold line-clamp-2 group-hover:text-blue-600 transition-colors">
                {item.product_name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">{item.domain}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setDetailsOpen(true)}>
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleRefresh} disabled={loading}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh Price
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => window.open(item.url, '_blank')}>
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Open URL
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>

        <CardContent className="pb-3">
          {item.product_image_url && (
            <div className="mb-4 rounded-lg overflow-hidden bg-gray-100">
              <img
                src={item.product_image_url}
                alt={item.product_name}
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-3xl font-bold text-blue-600">
                  ${item.current_price}
                </p>
                {item.original_price && item.original_price !== item.current_price && (
                  <p className="text-sm text-muted-foreground line-through">
                    ${item.original_price}
                  </p>
                )}
              </div>
              {priceChange !== 0 && (
                <div className={`flex items-center gap-1 ${priceChange < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {priceChange < 0 ? (
                    <TrendingDown className="h-4 w-4" />
                  ) : (
                    <TrendingUp className="h-4 w-4" />
                  )}
                  <span className="text-sm font-semibold">
                    {Math.abs(priceChange).toFixed(1)}%
                  </span>
                </div>
              )}
            </div>

            {item.discount_percentage && item.discount_percentage > 0 && (
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                {item.discount_percentage.toFixed(0)}% OFF
              </Badge>
            )}

            {item.alert_threshold && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <AlertCircle className="h-3 w-3" />
                Alert at ${item.alert_threshold}
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-3 border-t">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setDetailsOpen(true)}
          >
            View Details
          </Button>
        </CardFooter>
      </Card>

      <ItemDetailsDialog
        itemId={item.id}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </>
  );
}
