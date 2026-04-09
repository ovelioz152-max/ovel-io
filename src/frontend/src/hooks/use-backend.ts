import { createActor } from "@/backend";
import type {
  AnalyticsSummary,
  CreatorProfile,
  Order,
  Product,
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
