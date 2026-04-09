import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  useCollectionsByCreator,
  useCreateCollection,
  useCreatorProfile,
  useDeleteCollection,
  useProducts,
  useReorderCollections,
  useSetFeaturedCollection,
  useUpdateCollection,
} from "@/hooks/use-backend";
import type { Collection, CollectionId, CollectionInput } from "@/types";
import {
  ChevronDown,
  ChevronUp,
  FolderOpen,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DashboardLayout } from "./DashboardLayout";

// ── Collection Form ───────────────────────────────────────────────────────────

interface CollectionFormState {
  name: string;
  description: string;
  productIds: string[];
  isFeatured: boolean;
}

const defaultForm: CollectionFormState = {
  name: "",
  description: "",
  productIds: [],
  isFeatured: false,
};

function collectionToForm(c: Collection): CollectionFormState {
  return {
    name: c.name,
    description: c.description,
    productIds: c.productIds,
    isFeatured: c.isFeatured,
  };
}

// ── Collection Modal ──────────────────────────────────────────────────────────

function CollectionModal({
  open,
  onClose,
  existing,
  nextSortOrder,
}: {
  open: boolean;
  onClose: () => void;
  existing: Collection | null;
  nextSortOrder: number;
}) {
  const { data: products = [] } = useProducts();
  const { mutate: createCollection, isPending: isCreating } =
    useCreateCollection();
  const { mutate: updateCollection, isPending: isUpdating } =
    useUpdateCollection();

  const [form, setForm] = useState<CollectionFormState>(
    existing ? collectionToForm(existing) : defaultForm,
  );

  const isPending = isCreating || isUpdating;

  const toggleProduct = (id: string) => {
    setForm((prev) => ({
      ...prev,
      productIds: prev.productIds.includes(id)
        ? prev.productIds.filter((p) => p !== id)
        : [...prev.productIds, id],
    }));
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      toast.error("Collection name is required");
      return;
    }

    const input: CollectionInput = {
      name: form.name.trim(),
      description: form.description.trim(),
      productIds: form.productIds,
      isFeatured: form.isFeatured,
      sortOrder: existing?.sortOrder ?? nextSortOrder,
    };

    if (existing) {
      updateCollection(
        { collectionId: existing.id, input },
        {
          onSuccess: () => {
            toast.success("Collection updated");
            onClose();
          },
          onError: () => toast.error("Failed to update collection"),
        },
      );
    } else {
      createCollection(input, {
        onSuccess: () => {
          toast.success("Collection created");
          onClose();
        },
        onError: () => toast.error("Failed to create collection"),
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            {existing ? "Edit collection" : "New collection"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="col-name">Name *</Label>
            <Input
              id="col-name"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="e.g. Design Resources, Best Sellers"
              data-ocid="collection-name-input"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="col-desc">Description</Label>
            <Textarea
              id="col-desc"
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="What's in this collection?"
              rows={2}
              data-ocid="collection-desc-input"
            />
          </div>

          {/* Product multi-select */}
          <div className="space-y-2">
            <Label>Products</Label>
            {products.length === 0 ? (
              <p className="text-sm text-muted-foreground py-2">
                No products yet — create some first.
              </p>
            ) : (
              <div
                className="border border-border rounded-lg divide-y divide-border max-h-48 overflow-y-auto"
                data-ocid="collection-products-list"
              >
                {products.map((product) => {
                  const checked = form.productIds.includes(product.id);
                  const checkboxId = `product-checkbox-${product.id}`;
                  return (
                    <label
                      key={product.id}
                      htmlFor={checkboxId}
                      className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-muted/30 transition-colors"
                    >
                      <Checkbox
                        id={checkboxId}
                        checked={checked}
                        onCheckedChange={() => toggleProduct(product.id)}
                        aria-label={product.title}
                        data-ocid="collection-product-checkbox"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {product.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ${(Number(product.price) / 100).toFixed(2)}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}
            {form.productIds.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {form.productIds.length} product
                {form.productIds.length !== 1 ? "s" : ""} selected
              </p>
            )}
          </div>

          {/* Featured toggle */}
          <div className="flex items-center justify-between py-2 border-t border-border">
            <div>
              <p className="text-sm font-medium text-foreground">
                Set as featured
              </p>
              <p className="text-xs text-muted-foreground">
                Highlighted at the top of your storefront
              </p>
            </div>
            <Switch
              checked={form.isFeatured}
              onCheckedChange={(v) =>
                setForm((prev) => ({ ...prev, isFeatured: v }))
              }
              data-ocid="collection-featured-toggle"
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
              data-ocid="collection-save"
            >
              {isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              {existing ? "Save changes" : "Create collection"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Product Tags ──────────────────────────────────────────────────────────────

function ProductTags({
  productIds,
  allProducts,
}: {
  productIds: string[];
  allProducts: { id: string; title: string }[];
}) {
  const visible = productIds.slice(0, 3);
  const extra = productIds.length - 3;
  const productMap = new Map(allProducts.map((p) => [p.id, p.title]));

  if (productIds.length === 0) {
    return (
      <span className="text-xs text-muted-foreground italic">No products</span>
    );
  }

  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {visible.map((id) => (
        <Badge
          key={id}
          variant="secondary"
          className="text-xs font-normal max-w-[120px] truncate"
        >
          {productMap.get(id) ?? id}
        </Badge>
      ))}
      {extra > 0 && (
        <Badge variant="outline" className="text-xs text-muted-foreground">
          +{extra} more
        </Badge>
      )}
    </div>
  );
}

// ── Collection Card ───────────────────────────────────────────────────────────

function CollectionCard({
  collection,
  allProducts,
  isFirst,
  isLast,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
  onSetFeatured,
  isReordering,
}: {
  collection: Collection;
  allProducts: { id: string; title: string }[];
  isFirst: boolean;
  isLast: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onSetFeatured: () => void;
  isReordering: boolean;
}) {
  return (
    <Card
      className="border-border hover:shadow-sm transition-smooth"
      data-ocid="collection-card"
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {/* Reorder controls */}
          <div className="flex flex-col gap-0.5 pt-0.5 flex-shrink-0">
            <button
              type="button"
              className="min-w-[44px] min-h-[44px] rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              onClick={onMoveUp}
              disabled={isFirst || isReordering}
              aria-label="Move up"
              data-ocid="collection-move-up"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              className="min-w-[44px] min-h-[44px] rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              onClick={onMoveDown}
              disabled={isLast || isReordering}
              aria-label="Move down"
              data-ocid="collection-move-down"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 flex-wrap">
              <h3 className="font-display font-semibold text-sm text-foreground leading-snug">
                {collection.name}
              </h3>
              {collection.isFeatured && (
                <Badge
                  className="text-xs gap-1 bg-primary/10 text-primary border-primary/20 flex-shrink-0"
                  variant="outline"
                  data-ocid="collection-featured-badge"
                >
                  <Star className="w-2.5 h-2.5 fill-current" />
                  Featured
                </Badge>
              )}
            </div>

            <p className="text-xs text-muted-foreground mt-0.5">
              {collection.productIds.length} product
              {collection.productIds.length !== 1 ? "s" : ""}
              {collection.description && ` · ${collection.description}`}
            </p>

            <ProductTags
              productIds={collection.productIds}
              allProducts={allProducts}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {!collection.isFeatured && (
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8 text-muted-foreground hover:text-primary"
                aria-label="Set as featured"
                onClick={onSetFeatured}
                data-ocid="collection-set-featured"
              >
                <Star className="w-3.5 h-3.5" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-muted-foreground hover:text-foreground"
              aria-label="Edit collection"
              onClick={onEdit}
              data-ocid="collection-edit"
            >
              <Pencil className="w-3.5 h-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-muted-foreground hover:text-destructive"
              aria-label="Delete collection"
              onClick={onDelete}
              data-ocid="collection-delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Collections Page ──────────────────────────────────────────────────────────

export default function DashboardCollections() {
  const { data: profile } = useCreatorProfile();
  const creatorId = profile ? String(profile.principal) : "";
  const { data: collections = [], isLoading } =
    useCollectionsByCreator(creatorId);
  const { data: products = [] } = useProducts();
  const { mutate: deleteCollection } = useDeleteCollection();
  const { mutate: reorderCollections, isPending: isReordering } =
    useReorderCollections();
  const { mutate: setFeaturedCollection } = useSetFeaturedCollection();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(
    null,
  );
  const [deleteTarget, setDeleteTarget] = useState<Collection | null>(null);

  const sorted = [...collections].sort((a, b) => a.sortOrder - b.sortOrder);

  const handleEdit = (collection: Collection) => {
    setEditingCollection(collection);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditingCollection(null);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditingCollection(null);
  };

  const handleMove = (index: number, direction: "up" | "down") => {
    const newOrder = [...sorted];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    [newOrder[index], newOrder[targetIndex]] = [
      newOrder[targetIndex],
      newOrder[index],
    ];
    reorderCollections(
      newOrder.map((c) => c.id),
      {
        onError: () => toast.error("Failed to reorder collections"),
      },
    );
  };

  const handleSetFeatured = (id: CollectionId) => {
    setFeaturedCollection(id, {
      onSuccess: () => toast.success("Featured collection updated"),
      onError: () => toast.error("Failed to set featured collection"),
    });
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    deleteCollection(deleteTarget.id, {
      onSuccess: () => toast.success("Collection deleted"),
      onError: () => toast.error("Failed to delete collection"),
    });
    setDeleteTarget(null);
  };

  const nextSortOrder =
    sorted.length > 0 ? Math.max(...sorted.map((c) => c.sortOrder)) + 1 : 0;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Collections
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {isLoading
              ? "Loading…"
              : `${sorted.length} collection${sorted.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <Button
          size="sm"
          className="gap-2 font-semibold hidden md:flex"
          onClick={handleAdd}
          data-ocid="collections-add"
        >
          <Plus className="w-4 h-4" />
          New collection
        </Button>
      </div>

      {/* Loading skeletons */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28 w-full rounded-xl" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        /* Empty state */
        <div
          className="bg-card border border-dashed border-border rounded-xl p-16 text-center"
          data-ocid="collections-empty"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <FolderOpen className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground mb-1">
            No collections yet
          </h3>
          <p className="text-sm text-muted-foreground mb-4 max-w-xs mx-auto">
            Group your products to help buyers discover related items.
          </p>
          <Button
            size="sm"
            className="gap-1.5 font-semibold"
            onClick={handleAdd}
            data-ocid="collections-empty-cta"
          >
            <Plus className="w-4 h-4" />
            Create collection
          </Button>
        </div>
      ) : (
        /* Collections list */
        <div className="space-y-3" data-ocid="collections-list">
          {sorted.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              allProducts={products}
              isFirst={index === 0}
              isLast={index === sorted.length - 1}
              isReordering={isReordering}
              onEdit={() => handleEdit(collection)}
              onDelete={() => setDeleteTarget(collection)}
              onMoveUp={() => handleMove(index, "up")}
              onMoveDown={() => handleMove(index, "down")}
              onSetFeatured={() => handleSetFeatured(collection.id)}
            />
          ))}
        </div>
      )}

      {/* Mobile FAB */}
      <button
        type="button"
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-smooth hover:opacity-90 active:scale-95 z-50"
        onClick={handleAdd}
        aria-label="Add collection"
        data-ocid="collections-fab"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Create / Edit modal */}
      <CollectionModal
        open={modalOpen}
        onClose={handleClose}
        existing={editingCollection}
        nextSortOrder={nextSortOrder}
      />

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="collection-delete-dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete collection?</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleteTarget?.name}" will be permanently deleted. Your products
              won't be affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="collection-delete-cancel">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="collection-delete-confirm"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
}
