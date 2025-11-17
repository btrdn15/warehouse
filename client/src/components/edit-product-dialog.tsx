import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { type Product } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

const editProductSchema = z.object({
  name: z.string().min(1, "Бүтээгдэхүүний нэр оруулна уу"),
  price: z.number().min(0, "Үнэ 0-ээс их эсвэл тэнцүү байх ёстой"),
  initialQuantity: z.number().min(1, "Тоо хэмжээ 1-ээс их байх ёстой"),
});

type EditProductForm = z.infer<typeof editProductSchema>;

interface EditProductDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditProductDialog({
  product,
  open,
  onOpenChange,
}: EditProductDialogProps) {
  const { toast } = useToast();

  const form = useForm<EditProductForm>({
    resolver: zodResolver(editProductSchema),
    defaultValues: {
      name: product.name,
      price: product.price,
      initialQuantity: product.initialQuantity,
    },
  });

  const editProductMutation = useMutation({
    mutationFn: async (data: EditProductForm) => {
      return await apiRequest("PATCH", `/api/products/${product.id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Амжилттай",
        description: "Бүтээгдэхүүний мэдээлэл шинэчлэгдлээ",
      });
      onOpenChange(false);
    },
    onError: () => {
      toast({
        title: "Алдаа гарлаа",
        description: "Мэдээлэл шинэчлэхэд алдаа гарлаа",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: EditProductForm) => {
    editProductMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-edit-product">
        <DialogHeader>
          <DialogTitle className="text-xl">Бүтээгдэхүүн Засах</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">
                    Бүтээгдэхүүний нэр
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Жишээ: Сүү, Талх"
                      className="h-10"
                      data-testid="input-edit-product-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">
                    Үнэ (₮)
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="number"
                      min="0"
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                      className="h-10"
                      data-testid="input-edit-price"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="initialQuantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">
                    Эхний тоо хэмжээ
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="number"
                      min="1"
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                      className="h-10"
                      data-testid="input-edit-initial-quantity"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                data-testid="button-cancel-edit"
              >
                Цуцлах
              </Button>
              <Button
                type="submit"
                disabled={editProductMutation.isPending}
                data-testid="button-save-edit"
              >
                {editProductMutation.isPending ? "Хадгалж байна..." : "Хадгалах"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
