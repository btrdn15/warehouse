import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Pencil, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { type Product } from "@shared/schema";

interface ProductRowProps {
  product: Product;
  index: number;
  onEdit: () => void;
}

export function ProductRow({ product, index, onEdit }: ProductRowProps) {
  const { toast } = useToast();
  const [quantity, setQuantity] = useState<string>("");

  const quantityNum = parseInt(quantity) || 0;
  const productPrice = product.price ?? 0;
  const total = productPrice * quantityNum;

  const completeMutation = useMutation({
    mutationFn: async () => {
      if (!quantity || quantityNum <= 0) {
        throw new Error("Тоо ширхэг оруулна уу");
      }
      if (quantityNum > product.currentQuantity) {
        throw new Error("Агуулахад хүрэлцэхгүй байна");
      }
      return await apiRequest("POST", `/api/products/${product.id}/complete`, {
        quantity: quantityNum,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Амжилттай",
        description: `${quantityNum} ширхэг зарагдлаа. Нийт: ₮${total.toLocaleString()}`,
      });
      setQuantity("");
    },
    onError: (error: Error) => {
      toast({
        title: "Алдаа гарлаа",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return (
    <Card className="p-6" data-testid={`product-row-${product.id}`}>
      {/* Mobile Layout */}
      <div className="lg:hidden space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="text-sm text-muted-foreground mb-1">
              № {index}
            </div>
            <div className="font-medium text-lg text-foreground">
              {product.name}
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              Үлдэгдэл: {product.currentQuantity}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onEdit}
            data-testid={`button-edit-${product.id}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">
              Үнэ (₮)
            </label>
            <div
              className="h-10 px-3 rounded-md border bg-muted/50 flex items-center justify-end text-foreground font-medium tabular-nums"
              data-testid={`text-price-${product.id}`}
            >
              ₮ {productPrice.toLocaleString()}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">
              Тоо ширхэг
            </label>
            <Input
              type="number"
              min="0"
              max={product.currentQuantity}
              placeholder="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="h-10 text-right tabular-nums"
              data-testid={`input-quantity-${product.id}`}
            />
          </div>
        </div>

        {total > 0 && (
          <div className="pt-3 border-t">
            <div className="text-sm text-muted-foreground mb-1">
              Нийт үнэ
            </div>
            <div
              className="text-2xl font-semibold text-foreground tabular-nums"
              data-testid={`text-total-${product.id}`}
            >
              ₮ {total.toLocaleString()}
            </div>
          </div>
        )}

        <Button
          onClick={() => completeMutation.mutate()}
          disabled={!quantity || quantityNum <= 0 || completeMutation.isPending}
          className="w-full"
          data-testid={`button-complete-${product.id}`}
        >
          <Check className="h-4 w-4 mr-2" />
          {completeMutation.isPending ? "Боловсруулж байна..." : "Дуусгах"}
        </Button>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-4 items-center">
        {/* Index */}
        <div className="col-span-1 text-center font-medium text-muted-foreground tabular-nums">
          {index}
        </div>

        {/* Name */}
        <div className="col-span-2">
          <div className="font-medium text-foreground">{product.name}</div>
          <div className="text-sm text-muted-foreground mt-1">
            Үлдэгдэл: {product.currentQuantity}
          </div>
        </div>

        {/* Price Display */}
        <div className="col-span-2">
          <div
            className="h-10 px-3 rounded-md border bg-muted/50 flex items-center justify-end text-foreground font-medium tabular-nums"
            data-testid={`text-price-${product.id}`}
          >
            ₮ {productPrice.toLocaleString()}
          </div>
        </div>

        {/* Quantity Input */}
        <div className="col-span-2">
          <Input
            type="number"
            min="0"
            max={product.currentQuantity}
            placeholder="0"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="h-10 text-right tabular-nums"
            data-testid={`input-quantity-${product.id}`}
          />
        </div>

        {/* Total */}
        <div className="col-span-2">
          {total > 0 ? (
            <div
              className="text-lg font-semibold text-foreground tabular-nums text-right"
              data-testid={`text-total-${product.id}`}
            >
              ₮ {total.toLocaleString()}
            </div>
          ) : (
            <div className="text-muted-foreground text-right">-</div>
          )}
        </div>

        {/* Actions */}
        <div className="col-span-3 flex items-center justify-end gap-2">
          <Button
            onClick={() => completeMutation.mutate()}
            disabled={!quantity || quantityNum <= 0 || completeMutation.isPending}
            size="sm"
            data-testid={`button-complete-${product.id}`}
          >
            <Check className="h-4 w-4 mr-1" />
            {completeMutation.isPending ? "..." : "Дуусгах"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onEdit}
            data-testid={`button-edit-${product.id}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
