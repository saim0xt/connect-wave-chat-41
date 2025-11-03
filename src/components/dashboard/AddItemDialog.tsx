import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { itemsAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Link as LinkIcon } from 'lucide-react';

interface AddItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onItemAdded: () => void;
}

export function AddItemDialog({ open, onOpenChange, onItemAdded }: AddItemDialogProps) {
  const { toast } = useToast();
  const [url, setUrl] = useState('');
  const [alertThreshold, setAlertThreshold] = useState('');
  const [trackingFrequency, setTrackingFrequency] = useState('daily');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await itemsAPI.create({
        url,
        alert_threshold: alertThreshold ? parseFloat(alertThreshold) : undefined,
        tracking_frequency: trackingFrequency,
      });

      toast({
        title: 'Item added!',
        description: 'Price tracking has been enabled for this item.',
      });

      setUrl('');
      setAlertThreshold('');
      setTrackingFrequency('daily');
      onItemAdded();
    } catch (error: any) {
      toast({
        title: 'Failed to add item',
        description: error.response?.data?.error || 'Could not track this item',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Track New Item</DialogTitle>
          <DialogDescription>
            Enter the URL of the product or service you want to track
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="url">Product URL</Label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="url"
                  type="url"
                  placeholder="https://example.com/product"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Paste the full URL of the product page
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alertThreshold">Price Alert Threshold (Optional)</Label>
              <Input
                id="alertThreshold"
                type="number"
                step="0.01"
                placeholder="e.g., 49.99"
                value={alertThreshold}
                onChange={(e) => setAlertThreshold(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Get notified when price drops below this amount
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="frequency">Tracking Frequency</Label>
              <Select value={trackingFrequency} onValueChange={setTrackingFrequency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly (Pro)</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                How often should we check the price?
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                'Add Item'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
