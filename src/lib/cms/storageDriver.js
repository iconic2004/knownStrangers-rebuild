import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "src", "data", "cmsStore.json");

/**
 * Helper to read raw database object
 */
async function readStore() {
  try {
    const data = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read CMS store file:", error);
    return {
      products: [],
      collections: [],
      orders: [],
      customers: [],
      siteContent: {},
      coupons: [],
      reviews: [],
      settings: {},
      media: [],
    };
  }
}

/**
 * Helper to write updated store back to disk
 */
async function writeStore(store) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Failed to write CMS store file:", error);
    throw error;
  }
}

export const storageDriver = {
  // PRODUCTS
  async getProducts() {
    const store = await readStore();
    return (store.products || []).sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  },

  async getProductBySlug(slug) {
    const products = await this.getProducts();
    return products.find((p) => p.slug === slug) || null;
  },

  async getProductById(id) {
    const products = await this.getProducts();
    return products.find((p) => p.id === id) || null;
  },

  async saveProduct(productData) {
    const store = await readStore();
    const products = store.products || [];

    // Auto calculate stock sum from sizes if provided
    let totalStock = productData.stock;
    if (Array.isArray(productData.sizes) && productData.sizes.length > 0) {
      totalStock = productData.sizes.reduce((acc, curr) => acc + (Number(curr.stock) || 0), 0);
    }

    const updatedProduct = {
      ...productData,
      stock: Number(totalStock) >= 0 ? Number(totalStock) : 0,
      badge: Number(totalStock) <= 0 ? "Sold Out" : (productData.badge === "Sold Out" ? "" : (productData.badge || "")),
      updatedAt: new Date().toISOString(),
    };

    if (!updatedProduct.id) {
      updatedProduct.id = `prod-${Date.now()}`;
      updatedProduct.createdAt = new Date().toISOString();
      updatedProduct.displayOrder = products.length + 1;
      products.push(updatedProduct);
    } else {
      const idx = products.findIndex((p) => p.id === updatedProduct.id);
      if (idx !== -1) {
        products[idx] = { ...products[idx], ...updatedProduct };
      } else {
        products.push(updatedProduct);
      }
    }

    store.products = products;
    await writeStore(store);
    return updatedProduct;
  },

  async deleteProduct(id) {
    const store = await readStore();
    store.products = (store.products || []).filter((p) => p.id !== id);
    await writeStore(store);
    return true;
  },

  async reorderProducts(productIds) {
    const store = await readStore();
    const map = new Map((store.products || []).map((p) => [p.id, p]));
    const reordered = [];

    productIds.forEach((id, index) => {
      const prod = map.get(id);
      if (prod) {
        prod.displayOrder = index + 1;
        reordered.push(prod);
        map.delete(id);
      }
    });

    // Append remaining
    map.forEach((prod) => {
      prod.displayOrder = reordered.length + 1;
      reordered.push(prod);
    });

    store.products = reordered;
    await writeStore(store);
    return store.products;
  },

  // COLLECTIONS
  async getCollections() {
    const store = await readStore();
    return store.collections || [];
  },

  async saveCollection(collection) {
    const store = await readStore();
    const cols = store.collections || [];

    if (!collection.id) {
      collection.id = `col-${Date.now()}`;
      cols.push(collection);
    } else {
      const idx = cols.findIndex((c) => c.id === collection.id);
      if (idx !== -1) cols[idx] = collection;
      else cols.push(collection);
    }

    store.collections = cols;
    await writeStore(store);
    return collection;
  },

  async deleteCollection(id) {
    const store = await readStore();
    store.collections = (store.collections || []).filter((c) => c.id !== id);
    await writeStore(store);
    return true;
  },

  // ORDERS
  async getOrders() {
    const store = await readStore();
    return (store.orders || []).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  async updateOrderStatus(orderId, status, note = "", trackingNumber = "") {
    const store = await readStore();
    const orders = store.orders || [];
    const order = orders.find((o) => o.id === orderId);

    if (!order) throw new Error("Order not found");

    order.shippingStatus = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;

    if (!Array.isArray(order.timeline)) order.timeline = [];
    order.timeline.push({
      status,
      timestamp: new Date().toISOString(),
      note: note || `Order status updated to ${status} by admin`,
    });

    store.orders = orders;
    await writeStore(store);
    return order;
  },

  // CUSTOMERS
  async getCustomers() {
    const store = await readStore();
    return store.customers || [];
  },

  async updateCustomerNotes(customerId, notes) {
    const store = await readStore();
    const customers = store.customers || [];
    const cust = customers.find((c) => c.id === customerId);
    if (cust) {
      cust.notes = notes;
      store.customers = customers;
      await writeStore(store);
    }
    return cust;
  },

  // CONTENT
  async getSiteContent() {
    const store = await readStore();
    return store.siteContent || {};
  },

  async saveSiteContent(content) {
    const store = await readStore();
    store.siteContent = { ...store.siteContent, ...content };
    await writeStore(store);
    return store.siteContent;
  },

  // COUPONS
  async getCoupons() {
    const store = await readStore();
    return store.coupons || [];
  },

  async saveCoupon(coupon) {
    const store = await readStore();
    const coupons = store.coupons || [];

    if (!coupon.id) {
      coupon.id = `coup-${Date.now()}`;
      coupon.usageCount = coupon.usageCount || 0;
      coupons.push(coupon);
    } else {
      const idx = coupons.findIndex((c) => c.id === coupon.id);
      if (idx !== -1) coupons[idx] = coupon;
      else coupons.push(coupon);
    }

    store.coupons = coupons;
    await writeStore(store);
    return coupon;
  },

  async deleteCoupon(id) {
    const store = await readStore();
    store.coupons = (store.coupons || []).filter((c) => c.id !== id);
    await writeStore(store);
    return true;
  },

  // REVIEWS
  async getReviews() {
    const store = await readStore();
    return store.reviews || [];
  },

  async updateReview(reviewId, updateData) {
    const store = await readStore();
    const reviews = store.reviews || [];
    const idx = reviews.findIndex((r) => r.id === reviewId);
    if (idx !== -1) {
      reviews[idx] = { ...reviews[idx], ...updateData };
      store.reviews = reviews;
      await writeStore(store);
      return reviews[idx];
    }
    return null;
  },

  async deleteReview(reviewId) {
    const store = await readStore();
    store.reviews = (store.reviews || []).filter((r) => r.id !== reviewId);
    await writeStore(store);
    return true;
  },

  // SETTINGS
  async getSettings() {
    const store = await readStore();
    return store.settings || {};
  },

  async saveSettings(settings) {
    const store = await readStore();
    store.settings = { ...store.settings, ...settings };
    await writeStore(store);
    return store.settings;
  },

  // MEDIA
  async getMedia() {
    const store = await readStore();
    return store.media || [];
  },

  async addMediaAsset(asset) {
    const store = await readStore();
    const media = store.media || [];
    media.unshift(asset);
    store.media = media;
    await writeStore(store);
    return asset;
  },

  async deleteMediaAsset(id) {
    const store = await readStore();
    store.media = (store.media || []).filter((m) => m.id !== id);
    await writeStore(store);
    return true;
  },
};
