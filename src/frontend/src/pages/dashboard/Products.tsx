import { PriceDisplay } from "@/components/shared/PriceDisplay";
import { ProductTypeBadge } from "@/components/shared/ProductTypeBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateProduct,
  useDeleteProduct,
  useProducts,
  useUpdateProduct,
} from "@/hooks/use-backend";
import { useFileUpload } from "@/hooks/use-file-upload";
import type { Product, ProductTypeName } from "@/types";
import {
  Eye,
  EyeOff,
  ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { DashboardLayout } from "./DashboardLayout";

// ── Product Form State ────────────────────────────────────────────────────────

interface ProductFormState {
  title: string;
  description: string;
  price: string; // in dollars, converted to cents
  imageUrl: string;
  published: boolean;
  typeName: ProductTypeName;
  // DigitalDownload
  fileMetadata: string;
  // Course
  duration: string;
  moduleCount: string;
  // Booking
  sessionDuration: string;
  calendarServiceName: string;
  // Subscription
  billingInterval: string;
  stripeProductId: string;
}

const defaultForm: ProductFormState = {
  title: "",
  description: "",
  price: "",
  imageUrl: "",
  published: true,
  typeName: "DigitalDownload",
  fileMetadata: "",
  duration: "",
  moduleCount: "1",
  sessionDuration: "60",
  calendarServiceName: "",
  billingInterval: "monthly",
  stripeProductId: "",
};

function formToProduct(
  form: ProductFormState,
): Omit<
  Product,
  "id" | "creatorId" | "viewCount" | "clickCount" | "createdAt" | "updatedAt"
> {
  let productType: Product["productType"];

  switch (form.typeName) {
    case "DigitalDownload":
      productType = {
        kind: "DigitalDownload",
        fileMetadata: form.fileMetadata,
      };
      break;
    case "Course":
      productType = {
        kind: "Course",
        duration: form.duration,
        moduleCount: Number.parseInt(form.moduleCount, 10) || 1,
      };
      break;
    case "Booking":
      productType = {
        kind: "Booking",
        sessionDuration: Number.parseInt(form.sessionDuration, 10) || 60,
        calendarServiceName: form.calendarServiceName,
      };
      break;
    case "Subscription":
      productType = {
        kind: "Subscription",
        billingInterval: form.billingInterval,
        stripeProductId: form.stripeProductId,
      };
      break;
  }

  return {
    productType,
    title: form.title,
    description: form.description,
    price: BigInt(Math.round(Number.parseFloat(form.price || "0") * 100)),
    imageUrl: form.imageUrl,
    published: form.published,
  };
}

function productToForm(p: Product): ProductFormState {
  const base: ProductFormState = {
    ...defaultForm,
    title: p.title,
    description: p.description,
    price: (Number(p.price) / 100).toFixed(2),
    imageUrl: p.imageUrl,
    published: p.published,
    typeName: p.productType.kind,
  };
  if (p.productType.kind === "DigitalDownload") {
    base.fileMetadata = p.productType.fileMetadata;
  } else if (p.productType.kind === "Course") {
    base.duration = p.productType.duration;
    base.moduleCount = p.productType.moduleCount.toString();
  } else if (p.productType.kind === "Booking") {
    base.sessionDuration = p.productType.sessionDuration.toString();
    base.calendarServiceName = p.productType.calendarServiceName;
  } else if (p.productType.kind === "Subscription") {
    base.billingInterval = p.productType.billingInterval;
    base.stripeProductId = p.productType.stripeProductId;
  }
  return base;
}

// ── Type-Specific Fields ──────────────────────────────────────────────────────

function TypeSpecificFields({
  form,
  set,
}: {
  form: ProductFormState;
  set: (
    key: keyof ProductFormState,
  ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  switch (form.typeName) {
    case "DigitalDownload":
      return (
        <div className="space-y-1.5">
          <Label htmlFor="fileMetadata">File info / download URL</Label>
          <Input
            id="fileMetadata"
            value={form.fileMetadata}
            onChange={set("fileMetadata")}
            placeholder="e.g. course-material.zip or a download link"
          />
        </div>
      );
    case "Course":
      return (
        <>
          <div className="space-y-1.5">
            <Label htmlFor="duration">Course duration</Label>
            <Input
              id="duration"
              value={form.duration}
              onChange={set("duration")}
              placeholder="e.g. 4 hours"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="moduleCount">Number of modules</Label>
            <Input
              id="moduleCount"
              type="number"
              min="1"
              value={form.moduleCount}
              onChange={set("moduleCount")}
              placeholder="12"
            />
          </div>
        </>
      );
    case "Booking":
      return (
        <>
          <div className="space-y-1.5">
            <Label htmlFor="sessionDuration">Session duration (minutes)</Label>
            <Input
              id="sessionDuration"
              type="number"
              min="15"
              value={form.sessionDuration}
              onChange={set("sessionDuration")}
              placeholder="60"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="calendarServiceName">Calendar service</Label>
            <Input
              id="calendarServiceName"
              value={form.calendarServiceName}
              onChange={set("calendarServiceName")}
              placeholder="e.g. Calendly, TidyCal"
            />
          </div>
        </>
      );
    case "Subscription":
      return (
        <>
          <div className="space-y-1.5">
            <Label htmlFor="billingInterval">Billing interval</Label>
            <Input
              id="billingInterval"
              value={form.billingInterval}
              onChange={set("billingInterval")}
              placeholder="monthly"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="stripeProductId">Stripe product ID</Label>
            <Input
              id="stripeProductId"
              value={form.stripeProductId}
              onChange={set("stripeProductId")}
              placeholder="prod_xxx"
            />
          </div>
        </>
      );
  }
}

// ── Product Modal ─────────────────────────────────────────────────────────────

function ProductModal({
  open,
  onClose,
  existing,
}: {
  open: boolean;
  onClose: () => void;
  existing: Product | null;
}) {
  const { mutate: createProduct, isPending: isCreating } = useCreateProduct();
  const { mutate: updateProduct, isPending: isUpdating } = useUpdateProduct();
  const { uploadFile, state: uploadState } = useFileUpload();
  const fileRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ProductFormState>(
    existing ? productToForm(existing) : defaultForm,
  );

  const set =
    (key: keyof ProductFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blob = await uploadFile(file);
    if (blob) {
      setForm((prev) => ({ ...prev, imageUrl: blob.getDirectURL() }));
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blob = await uploadFile(file);
    if (blob) {
      setForm((prev) => ({ ...prev, fileMetadata: blob.getDirectURL() }));
    }
  };

  const isPending = isCreating || isUpdating;

  const handleSave = () => {
    if (!form.title.trim()) {
      toast.error("Product title is required");
      return;
    }
    if (!form.price || Number.isNaN(Number.parseFloat(form.price))) {
      toast.error("Valid price is required");
      return;
    }
    const data = formToProduct(form);
    if (existing) {
      updateProduct(
        { id: existing.id, ...data },
        {
          onSuccess: () => {
            toast.success("Product updated");
            onClose();
          },
          onError: () => toast.error("Failed to update product"),
        },
      );
    } else {
      createProduct(data, {
        onSuccess: () => {
          toast.success("Product created");
          onClose();
        },
        onError: () => toast.error("Failed to create product"),
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            {existing ? "Edit product" : "New product"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Thumbnail */}
          <div className="space-y-1.5">
            <Label>Product image</Label>
            <button
              type="button"
              className="relative w-full h-36 rounded-xl border-2 border-dashed border-border bg-muted/30 flex items-center justify-center cursor-pointer hover:border-primary/40 hover:bg-muted/50 transition-smooth overflow-hidden"
              onClick={() => imageRef.current?.click()}
            >
              {form.imageUrl ? (
                <img
                  src={form.imageUrl}
                  alt="Product thumbnail"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <ImageIcon className="w-6 h-6" />
                  <span className="text-xs">Click to upload image</span>
                </div>
              )}
              {uploadState.isUploading && (
                <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-primary" />
                </div>
              )}
            </button>
            <input
              ref={imageRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </div>

          {/* Product type */}
          <div className="space-y-1.5">
            <Label>Product type</Label>
            <Select
              value={form.typeName}
              onValueChange={(v) =>
                setForm((prev) => ({ ...prev, typeName: v as ProductTypeName }))
              }
            >
              <SelectTrigger data-ocid="product-type-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DigitalDownload">
                  📦 Digital Download
                </SelectItem>
                <SelectItem value="Course">🎓 Course</SelectItem>
                <SelectItem value="Booking">📅 Booking / Session</SelectItem>
                <SelectItem value="Subscription">🔄 Subscription</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Core fields */}
          <div className="space-y-1.5">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={form.title}
              onChange={set("title")}
              placeholder="e.g. Ultimate Marketing Playbook"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={set("description")}
              placeholder="Describe what buyers will get..."
              rows={3}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="price">Price (USD) *</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                $
              </span>
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={set("price")}
                placeholder="29.00"
                className="pl-7"
              />
            </div>
          </div>

          {/* Type-specific fields */}
          <TypeSpecificFields form={form} set={set} />

          {/* File upload for digital download */}
          {form.typeName === "DigitalDownload" && (
            <div className="space-y-1.5">
              <Label>Upload file (optional)</Label>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-xs"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploadState.isUploading}
                >
                  {uploadState.isUploading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  {uploadState.isUploading
                    ? `Uploading ${uploadState.progress}%`
                    : "Upload file"}
                </Button>
                {form.fileMetadata && (
                  <span className="text-xs text-muted-foreground truncate max-w-32">
                    File uploaded ✓
                  </span>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                onChange={handleFileUpload}
              />
            </div>
          )}

          {/* Published toggle */}
          <div className="flex items-center justify-between py-2 border-t border-border">
            <div>
              <p className="text-sm font-medium text-foreground">Published</p>
              <p className="text-xs text-muted-foreground">
                Visible on your storefront
              </p>
            </div>
            <Switch
              checked={form.published}
              onCheckedChange={(v) =>
                setForm((prev) => ({ ...prev, published: v }))
              }
              data-ocid="product-published-toggle"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={isPending}
              data-ocid="product-save"
            >
              {isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              {existing ? "Save changes" : "Create product"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Products Page ─────────────────────────────────────────────────────────────

export default function DashboardProducts() {
  const { data: products = [], isLoading } = useProducts();
  const { mutate: deleteProduct, isPending: isDeleting } = useDeleteProduct();
  const { mutate: updateProduct } = useUpdateProduct();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = (product: Product) => {
    if (!confirm(`Delete "${product.title}"? This cannot be undone.`)) return;
    deleteProduct(product.id, {
      onSuccess: () => toast.success("Product deleted"),
      onError: () => toast.error("Failed to delete product"),
    });
  };

  const handleTogglePublish = (product: Product) => {
    updateProduct(
      { id: product.id, published: !product.published },
      {
        onSuccess: () =>
          toast.success(
            product.published ? "Product unpublished" : "Product published",
          ),
        onError: () => toast.error("Failed to update product"),
      },
    );
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Products
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {products.length} product{products.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          size="sm"
          className="gap-2 font-semibold hidden md:flex"
          onClick={handleAdd}
          data-ocid="products-add"
        >
          <Plus className="w-4 h-4" />
          New product
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div
          className="bg-card border border-dashed border-border rounded-xl p-16 text-center"
          data-ocid="products-empty"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <Plus className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground mb-1">
            No products yet
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Create your first product and start selling.
          </p>
          <Button
            size="sm"
            className="gap-1.5 font-semibold"
            onClick={handleAdd}
            data-ocid="products-empty-cta"
          >
            <Plus className="w-4 h-4" />
            Create product
          </Button>
        </div>
      ) : (
        <>
          {/* Desktop list */}
          <div className="hidden md:block bg-card rounded-xl border border-border overflow-hidden">
            <div className="grid grid-cols-[3fr_1fr_auto_auto] gap-4 px-4 py-2.5 border-b border-border bg-muted/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <span>Product</span>
              <span className="text-right">Price</span>
              <span>Status</span>
              <span>Actions</span>
            </div>
            {products.map((product) => (
              <div
                key={product.id}
                className="grid grid-cols-[3fr_1fr_auto_auto] gap-4 items-center px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/20 transition-smooth group"
                data-ocid="product-row"
              >
                {/* Product info */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                        <ImageIcon className="w-4 h-4 text-primary/40" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">
                      {product.title}
                    </p>
                    <ProductTypeBadge productType={product.productType} />
                  </div>
                </div>

                {/* Price */}
                <PriceDisplay
                  priceCents={product.price}
                  size="sm"
                  className="text-right"
                />

                {/* Status toggle */}
                <div className="flex items-center gap-1.5">
                  <Switch
                    checked={product.published}
                    onCheckedChange={() => handleTogglePublish(product)}
                    aria-label={product.published ? "Unpublish" : "Publish"}
                    data-ocid="product-publish-toggle"
                  />
                  <span className="text-xs text-muted-foreground w-16">
                    {product.published ? (
                      <span className="flex items-center gap-1 text-primary">
                        <Eye className="w-3 h-3" /> Live
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <EyeOff className="w-3 h-3" /> Draft
                      </span>
                    )}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8 text-muted-foreground hover:text-foreground"
                    aria-label="Edit product"
                    onClick={() => handleEdit(product)}
                    data-ocid="product-edit"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8 text-muted-foreground hover:text-destructive"
                    aria-label="Delete product"
                    onClick={() => handleDelete(product)}
                    disabled={isDeleting}
                    data-ocid="product-delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {products.map((product) => (
              <Card
                key={product.id}
                className="border-border"
                data-ocid="product-card"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                          <ImageIcon className="w-5 h-5 text-primary/40" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-foreground text-sm leading-snug">
                          {product.title}
                        </p>
                        <span className="font-semibold text-sm text-foreground flex-shrink-0">
                          ${(Number(product.price) / 100).toFixed(0)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <ProductTypeBadge productType={product.productType} />
                        {!product.published && (
                          <Badge
                            variant="outline"
                            className="text-xs text-muted-foreground border-muted-foreground/30"
                          >
                            <EyeOff className="w-2.5 h-2.5 mr-1" />
                            Draft
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 gap-1.5 text-xs h-8"
                          onClick={() => handleEdit(product)}
                        >
                          <Pencil className="w-3 h-3" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 text-xs h-8"
                          onClick={() => handleTogglePublish(product)}
                        >
                          {product.published ? (
                            <EyeOff className="w-3 h-3" />
                          ) : (
                            <Eye className="w-3 h-3" />
                          )}
                          {product.published ? "Unpublish" : "Publish"}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(product)}
                          disabled={isDeleting}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* FAB on mobile */}
      <button
        type="button"
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-smooth hover:opacity-90 active:scale-95 z-50"
        onClick={handleAdd}
        aria-label="Add product"
        data-ocid="products-fab"
      >
        <Plus className="w-6 h-6" />
      </button>

      <ProductModal
        open={modalOpen}
        onClose={handleClose}
        existing={editingProduct}
      />
    </DashboardLayout>
  );
}
