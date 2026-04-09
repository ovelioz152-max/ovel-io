import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ProductInput {
    title: string;
    published: boolean;
    description: string;
    productType: ProductType;
    imageUrl: string;
    price: bigint;
}
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface FileMetadata {
    url: string;
    name: string;
    size: bigint;
}
export interface CreatorProfileInput {
    bio: string;
    displayName: string;
    primaryColor: string;
    socialLinks: SocialLinks;
    slug: string;
    accentColor: string;
    avatarUrl: string;
    fontPairing: string;
}
export type ProductType = {
    __kind__: "Course";
    Course: {
        duration: bigint;
        moduleCount: bigint;
    };
} | {
    __kind__: "DigitalDownload";
    DigitalDownload: {
        fileMetadata: FileMetadata;
    };
} | {
    __kind__: "Booking";
    Booking: {
        sessionDuration: Variant_min15_min30_min60;
        calendarServiceName: string;
    };
} | {
    __kind__: "Subscription";
    Subscription: {
        billingInterval: Variant_monthly_yearly;
        stripeProductId: string;
    };
};
export interface OrderInput {
    buyerEmail: string;
    productId: ProductId;
    currency: string;
    stripePaymentIntentId: string;
    amount: bigint;
}
export interface SocialLinks {
    linkedin?: string;
    tiktok?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
}
export interface AnalyticsSummary {
    totalViews: bigint;
    byProduct: Array<ProductAnalytics>;
    totalRevenue: bigint;
    totalClicks: bigint;
}
export interface ProductAnalytics {
    totalViews: bigint;
    productId: ProductId;
    totalClicks: bigint;
}
export interface Order {
    id: OrderId;
    status: OrderStatus;
    buyerEmail: string;
    createdAt: Timestamp;
    creatorId: CreatorId;
    productId: ProductId;
    currency: string;
    stripePaymentIntentId: string;
    amount: bigint;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type CreatorId = Principal;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface CreatorProfile {
    bio: string;
    principal: Principal;
    displayName: string;
    primaryColor: string;
    socialLinks: SocialLinks;
    createdAt: Timestamp;
    slug: string;
    accentColor: string;
    updatedAt: Timestamp;
    avatarUrl: string;
    fontPairing: string;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export type ProductId = bigint;
export interface Product {
    id: ProductId;
    title: string;
    published: boolean;
    createdAt: Timestamp;
    creatorId: CreatorId;
    description: string;
    productType: ProductType;
    updatedAt: Timestamp;
    imageUrl: string;
    clickCount: bigint;
    viewCount: bigint;
    price: bigint;
}
export type OrderId = bigint;
export enum OrderStatus {
    pending = "pending",
    completed = "completed",
    failed = "failed"
}
export enum TimeRange {
    all = "all",
    days30 = "days30",
    days7 = "days7"
}
export enum Variant_min15_min30_min60 {
    min15 = "min15",
    min30 = "min30",
    min60 = "min60"
}
export enum Variant_monthly_yearly {
    monthly = "monthly",
    yearly = "yearly"
}
export interface backendInterface {
    confirmStripePayment(paymentIntentId: string, status: OrderStatus): Promise<void>;
    createCheckoutSession(productId: ProductId, buyerEmail: string, successUrl: string, cancelUrl: string): Promise<string>;
    createCreatorProfile(input: CreatorProfileInput): Promise<CreatorProfile>;
    createOrder(input: OrderInput): Promise<Order>;
    createProduct(input: ProductInput): Promise<Product>;
    deleteProduct(id: ProductId): Promise<boolean>;
    getAnalytics(range: TimeRange): Promise<AnalyticsSummary>;
    getCreatorBySlug(slug: string): Promise<CreatorProfile | null>;
    getCreatorProfile(principal: Principal): Promise<CreatorProfile | null>;
    getCreatorRevenue(): Promise<bigint>;
    getProduct(id: ProductId): Promise<Product | null>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    isStripeConfigured(): Promise<boolean>;
    listMyProducts(): Promise<Array<Product>>;
    listOrdersByCreator(): Promise<Array<Order>>;
    listProductsByCreator(creatorId: Principal): Promise<Array<Product>>;
    recordProductClick(productId: ProductId): Promise<void>;
    recordProductView(productId: ProductId): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateCreatorProfile(input: CreatorProfileInput): Promise<CreatorProfile>;
    updateOrderStatus(orderId: OrderId, status: OrderStatus): Promise<Order>;
    updateProduct(id: ProductId, input: ProductInput): Promise<Product>;
}
