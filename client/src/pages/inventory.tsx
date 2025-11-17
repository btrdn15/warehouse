import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Product } from "@shared/schema";
import { AddProductDialog } from "@/components/add-product-dialog";
import { EditProductDialog } from "@/components/edit-product-dialog";
import { ProductRow } from "@/components/product-row";

export default function Inventory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-foreground mb-6">
            Агуулах Удирдлага
          </h1>

          {/* Search and Add Product */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative flex-1 w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Бүтээгдэхүүн хайх..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
                data-testid="input-search"
              />
            </div>
            <Button
              onClick={() => setIsAddDialogOpen(true)}
              className="h-12 px-6"
              data-testid="button-add-product"
            >
              <Plus className="h-5 w-5 mr-2" />
              Бүтээгдэхүүн Нэмэх
            </Button>
          </div>
        </div>

        {/* Product List */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6">
                <div className="animate-pulse space-y-4">
                  <div className="h-4 bg-muted rounded w-1/4"></div>
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <div className="text-muted-foreground mb-4">
                {searchQuery
                  ? "Илэрц олдсонгүй"
                  : "Одоогоор бүтээгдэхүүн байхгүй байна"}
              </div>
              {!searchQuery && (
                <Button
                  onClick={() => setIsAddDialogOpen(true)}
                  variant="outline"
                  data-testid="button-add-first-product"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Эхний бүтээгдэхүүнээ нэмэх
                </Button>
              )}
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {/* Table Header - Desktop Only */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-6 py-3 text-sm font-medium text-muted-foreground">
              <div className="col-span-1 text-center">№</div>
              <div className="col-span-2">Нэр</div>
              <div className="col-span-2">Үнэ (₮)</div>
              <div className="col-span-2">Тоо ширхэг</div>
              <div className="col-span-2">Нийт үнэ (₮)</div>
              <div className="col-span-3 text-right">Үйлдэл</div>
            </div>

            {/* Product Rows */}
            {filteredProducts.map((product, index) => (
              <ProductRow
                key={product.id}
                product={product}
                index={index + 1}
                onEdit={() => setEditingProduct(product)}
              />
            ))}
          </div>
        )}

        {/* Warehouse Section */}
        {filteredProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">
              Агуулах
            </h2>
            <Card className="p-6">
              <div className="space-y-4">
                {/* Warehouse Header */}
                <div className="grid grid-cols-3 gap-4 pb-3 border-b text-sm font-medium text-muted-foreground">
                  <div>Бүтээгдэхүүн</div>
                  <div className="text-right">Эхний тоо хэмжээ</div>
                  <div className="text-right">Одоогийн үлдэгдэл</div>
                </div>

                {/* Warehouse Items */}
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="grid grid-cols-3 gap-4 py-3 hover-elevate rounded-md px-4"
                    data-testid={`warehouse-item-${product.id}`}
                  >
                    <div className="font-medium text-foreground">
                      {product.name}
                    </div>
                    <div className="text-right tabular-nums text-foreground">
                      {product.initialQuantity}
                    </div>
                    <div
                      className={`text-right tabular-nums font-medium ${
                        product.currentQuantity < product.initialQuantity * 0.2
                          ? "text-destructive"
                          : "text-foreground"
                      }`}
                      data-testid={`warehouse-stock-${product.id}`}
                    >
                      {product.currentQuantity}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Dialogs */}
      <AddProductDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      />

      {editingProduct && (
        <EditProductDialog
          product={editingProduct}
          open={!!editingProduct}
          onOpenChange={(open) => !open && setEditingProduct(null)}
        />
      )}
    </div>
  );
}
