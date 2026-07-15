export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  itemByName(name) {
    return this.page.locator('.inventory_item', { hasText: name });
  }

  async addItemToCart(name) {
    await this.itemByName(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeItemFromCart(name) {
    await this.itemByName(name).getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(optionValue) {
    await this.sortDropdown.selectOption(optionValue);
  }

  async getDisplayedPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();
    return prices.map((p) => parseFloat(p.replace('$', '')));
  }

  async getDisplayedNames() {
    return this.page.locator('.inventory_item_name').allTextContents();
  }
}
