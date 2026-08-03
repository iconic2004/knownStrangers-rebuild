import { storageDriver } from "./storageDriver";

export const cmsService = {
  // PRODUCTS
  async getAllProducts() {
    const products = await storageDriver.getProducts();
    return products.map(this._normalizeProduct);
  },

  async getProductBySlug(slug) {
    const prod = await storageDriver.getProductBySlug(slug);
    return prod ? this._normalizeProduct(prod) : null;
  },

  async getProductById(id) {
    const prod = await storageDriver.getProductById(id);
    return prod ? this._normalizeProduct(prod) : null;
  },

  async saveProduct(productData) {
    // Generate slug from name if missing
    if (!productData.slug && productData.name) {
      productData.slug = this.generateSlug(productData.name);
    }
    const saved = await storageDriver.saveProduct(productData);
    return this._normalizeProduct(saved);
  },

  async deleteProduct(id) {
    return await storageDriver.deleteProduct(id);
  },

  async reorderProducts(ids) {
    const reordered = await storageDriver.reorderProducts(ids);
    return reordered.map(this._normalizeProduct);
  },

  generateSlug(name) {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  },

  // Normalization logic ensures automatic calculation of Sold Out state & backward compatibility
  _normalizeProduct(prod) {
    if (!prod) return null;

    // Calculate total stock if sizes are present
    let totalStock = Number(prod.stock);
    if (Array.isArray(prod.sizes) && prod.sizes.length > 0) {
      totalStock = prod.sizes.reduce((sum, sizeObj) => {
        return sum + (sizeObj.stock === true ? 1 : Number(sizeObj.stock) || 0);
      }, 0);
    }

    const isSoldOut = totalStock <= 0;

    return {
      ...prod,
      stock: totalStock,
      isSoldOut,
      badge: isSoldOut ? "Sold Out" : (prod.badge === "Sold Out" ? "" : prod.badge || ""),
      // Ensure images is always an array of at least 1 image
      images: Array.isArray(prod.images) && prod.images.length > 0 ? prod.images : [prod.image || "/images/products/demo.webp"],
      // Primary thumbnail image
      image: Array.isArray(prod.images) && prod.images.length > 0 ? prod.images[0] : (prod.image || "/images/products/demo.webp"),
    };
  },

  // ORDERS
  async getAllOrders() {
    return await storageDriver.getOrders();
  },

  async updateOrderStatus(orderId, status, note, trackingNumber) {
    return await storageDriver.updateOrderStatus(orderId, status, note, trackingNumber);
  },

  // CUSTOMERS
  async getAllCustomers() {
    return await storageDriver.getCustomers();
  },

  async updateCustomerNotes(id, notes) {
    return await storageDriver.updateCustomerNotes(id, notes);
  },

  // CONTENT
  async getSiteContent() {
    return await storageDriver.getSiteContent();
  },

  async saveSiteContent(content) {
    return await storageDriver.saveSiteContent(content);
  },

  // COLLECTIONS
  async getCollections() {
    return await storageDriver.getCollections();
  },

  async saveCollection(col) {
    return await storageDriver.saveCollection(col);
  },

  async deleteCollection(id) {
    return await storageDriver.deleteCollection(id);
  },

  // COUPONS
  async getCoupons() {
    return await storageDriver.getCoupons();
  },

  async saveCoupon(coupon) {
    return await storageDriver.saveCoupon(coupon);
  },

  async deleteCoupon(id) {
    return await storageDriver.deleteCoupon(id);
  },

  // REVIEWS
  async getReviews() {
    return await storageDriver.getReviews();
  },

  async updateReview(id, update) {
    return await storageDriver.updateReview(id, update);
  },

  async deleteReview(id) {
    return await storageDriver.deleteReview(id);
  },

  // SETTINGS
  async getSettings() {
    return await storageDriver.getSettings();
  },

  async saveSettings(settings) {
    return await storageDriver.saveSettings(settings);
  },

  // MEDIA
  async getMedia() {
    return await storageDriver.getMedia();
  },

  async addMediaAsset(asset) {
    return await storageDriver.addMediaAsset(asset);
  },

  async deleteMediaAsset(id) {
    return await storageDriver.deleteMediaAsset(id);
  },
};
