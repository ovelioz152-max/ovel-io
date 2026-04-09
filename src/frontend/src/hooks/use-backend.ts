import { createActor } from "@/backend";
import type {
  AnalyticsSummary,
  Collection,
  CollectionId,
  CollectionInput,
  CreatorId,
  CreatorProfile,
  ExtendedAnalyticsSummary,
  Order,
  Product,
  ProductId,
  ReferralLink,
  ReferralStats,
  TimeRange,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ── Creator Profile ──────────────────────────────────────────────────────────

export function useCreatorProfile() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<CreatorProfile | null>({
    queryKey: ["creatorProfile"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getCreatorProfile: () => Promise<CreatorProfile | null>;
        }
      ).getCreatorProfile();
      return result ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreatorBySlug(slug: string) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<CreatorProfile | null>({
    queryKey: ["creator", slug],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getCreatorBySlug: (s: string) => Promise<CreatorProfile | null>;
        }
      ).getCreatorBySlug(slug);
      return result ?? null;
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useUpdateCreatorProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: Partial<CreatorProfile>) => {
      if (!actor) throw new Error("Actor not available");
      await (
        actor as unknown as {
          updateCreatorProfile: (p: Partial<CreatorProfile>) => Promise<void>;
        }
      ).updateCreatorProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["creatorProfile"] });
    },
  });
}

// ── Products ─────────────────────────────────────────────────────────────────

export function useProducts() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { listMyProducts: () => Promise<Product[]> }
      ).listMyProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProductsByCreator(creatorSlug: string) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Product[]>({
    queryKey: ["products", "creator", creatorSlug],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as {
          listProductsByCreator: (s: string) => Promise<Product[]>;
        }
      ).listProductsByCreator(creatorSlug);
    },
    enabled: !!actor && !isFetching && !!creatorSlug,
  });
}

export function useProduct(id: string) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Product | null>({
    queryKey: ["product", id],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getProduct: (id: string) => Promise<Product | null>;
        }
      ).getProduct(id);
      return result ?? null;
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateProduct() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      product: Omit<
        Product,
        | "id"
        | "creatorId"
        | "viewCount"
        | "clickCount"
        | "createdAt"
        | "updatedAt"
      >,
    ) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          createProduct: (p: typeof product) => Promise<Product>;
        }
      ).createProduct(product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: Partial<Product> & { id: string }) => {
      if (!actor) throw new Error("Actor not available");
      await (
        actor as unknown as {
          updateProduct: (id: string, p: Partial<Product>) => Promise<void>;
        }
      ).updateProduct(id, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      await (
        actor as unknown as { deleteProduct: (id: string) => Promise<void> }
      ).deleteProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

// ── Orders ───────────────────────────────────────────────────────────────────

export function useOrders() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { listOrdersByCreator: () => Promise<Order[]> }
      ).listOrdersByCreator();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (order: { productId: string; buyerEmail: string }) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as { createOrder: (o: typeof order) => Promise<Order> }
      ).createOrder(order);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useCreateCheckoutSession() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      productId,
      buyerEmail,
    }: {
      productId: string;
      buyerEmail: string;
    }): Promise<string | null> => {
      if (!actor) throw new Error("Actor not available");
      const result = await (
        actor as unknown as {
          createCheckoutSession: (
            productId: string,
            buyerEmail: string,
          ) => Promise<string | null>;
        }
      ).createCheckoutSession(productId, buyerEmail);
      return result ?? null;
    },
  });
}

// ── Analytics ────────────────────────────────────────────────────────────────

export function useAnalytics(timeRange: TimeRange = "days30") {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<AnalyticsSummary | null>({
    queryKey: ["analytics", timeRange],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getAnalytics: (r: TimeRange) => Promise<AnalyticsSummary | null>;
        }
      ).getAnalytics(timeRange);
      return result ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Tracking ─────────────────────────────────────────────────────────────────

export function useRecordProductView() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (productId: string) => {
      if (!actor) return;
      await (
        actor as unknown as { recordProductView: (id: string) => Promise<void> }
      ).recordProductView(productId);
    },
  });
}

export function useRecordProductClick() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (productId: string) => {
      if (!actor) return;
      await (
        actor as unknown as {
          recordProductClick: (id: string) => Promise<void>;
        }
      ).recordProductClick(productId);
    },
  });
}

// ── Collections ──────────────────────────────────────────────────────────────

export function useCollectionsByCreator(creatorId: CreatorId) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Collection[]>({
    queryKey: ["collections", "creator", creatorId],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as {
          listCollectionsByCreator: (id: CreatorId) => Promise<Collection[]>;
        }
      ).listCollectionsByCreator(creatorId);
    },
    enabled: !!actor && !isFetching && !!creatorId,
  });
}

export function useCollection(collectionId: CollectionId) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Collection | null>({
    queryKey: ["collection", collectionId],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getCollection: (id: CollectionId) => Promise<Collection | null>;
        }
      ).getCollection(collectionId);
      return result ?? null;
    },
    enabled: !!actor && !isFetching && collectionId != null,
  });
}

export function useCreateCollection() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CollectionInput) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          createCollection: (input: CollectionInput) => Promise<Collection>;
        }
      ).createCollection(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    },
  });
}

export function useUpdateCollection() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      collectionId,
      input,
    }: {
      collectionId: CollectionId;
      input: CollectionInput;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          updateCollection: (
            id: CollectionId,
            input: CollectionInput,
          ) => Promise<Collection>;
        }
      ).updateCollection(collectionId, input);
    },
    onSuccess: (_data, { collectionId }) => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
      queryClient.invalidateQueries({ queryKey: ["collection", collectionId] });
    },
  });
}

export function useDeleteCollection() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (collectionId: CollectionId) => {
      if (!actor) throw new Error("Actor not available");
      await (
        actor as unknown as {
          deleteCollection: (id: CollectionId) => Promise<void>;
        }
      ).deleteCollection(collectionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    },
  });
}

export function useReorderCollections() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderedIds: CollectionId[]) => {
      if (!actor) throw new Error("Actor not available");
      await (
        actor as unknown as {
          reorderCollections: (ids: CollectionId[]) => Promise<void>;
        }
      ).reorderCollections(orderedIds);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    },
  });
}

export function useSetFeaturedCollection() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (collectionId: CollectionId) => {
      if (!actor) throw new Error("Actor not available");
      await (
        actor as unknown as {
          setFeaturedCollection: (id: CollectionId) => Promise<void>;
        }
      ).setFeaturedCollection(collectionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    },
  });
}

// ── Referral Links ────────────────────────────────────────────────────────────

export function useGenerateReferralLink() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (): Promise<ReferralLink> => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as unknown as {
          generateReferralLink: () => Promise<ReferralLink>;
        }
      ).generateReferralLink();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["referralStats"] });
    },
  });
}

export function useReferralStats() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<ReferralStats | null>({
    queryKey: ["referralStats"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getReferralStats: () => Promise<ReferralStats | null>;
        }
      ).getReferralStats();
      return result ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Social Share ──────────────────────────────────────────────────────────────

export function useRecordSocialShare() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      productId,
      platform,
    }: {
      productId: ProductId;
      platform: string;
    }) => {
      if (!actor) return;
      await (
        actor as unknown as {
          recordSocialShare: (
            productId: ProductId,
            platform: string,
          ) => Promise<void>;
        }
      ).recordSocialShare(productId, platform);
    },
  });
}

// ── Extended Analytics ────────────────────────────────────────────────────────

export function useExtendedAnalyticsSummary() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<ExtendedAnalyticsSummary | null>({
    queryKey: ["extendedAnalytics"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getExtendedAnalyticsSummary: () => Promise<ExtendedAnalyticsSummary | null>;
        }
      ).getExtendedAnalyticsSummary();
      return result ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}
