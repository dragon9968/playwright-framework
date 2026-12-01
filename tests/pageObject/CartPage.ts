import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { CartPageUI } from '../pageUI/CartPageUI';

export class CartPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async clearCart() {
        await this.step('Dọn sạch giỏ hàng (Empty Cart)', async () => {
            if (!this.page.url().includes('/checkout/cart/')) {
                await this.navigateTo('/checkout/cart/');
            }

            const emptyCartBtn = this.getByRole('button', 'Empty Cart');
            if (await emptyCartBtn.isVisible()) {
                await emptyCartBtn.click();
                await this.waitForPageLoad('domcontentloaded');
            }
        });
    }

    async enterCouponCode(couponCode: string) {
        await this.step(`Nhập mã giảm giá: "${couponCode}"`, async () => {
            await this.fillInput(CartPageUI.COUPON_INPUT, couponCode);
        });
    }

    async clickApplyCoupon() {
        await this.step('Bấm nút Apply Coupon', async () => {
            await this.clickElement(CartPageUI.APPLY_COUPON_BUTTON);
        });
    }

    async enterQuantity(quantity: string): Promise<void> {
        await this.step(`Cập nhật số lượng sản phẩm thành: ${quantity}`, async () => {
            const qtyInput = this.page.locator(CartPageUI.QTY_INPUT).first();
            await qtyInput.fill(quantity);
            await qtyInput.press('Enter');
            await this.waitForPageLoad('domcontentloaded');
        });
    }

    async clickUpdate() {
        await this.step('Bấm nút Update giỏ hàng', async () => {
            await this.clickElement(CartPageUI.UPDATE_BUTTON);
        });
    }

    async clickEmptyCart() {
        await this.step('Bấm nút Empty Cart', async () => {
            await this.clickElement(CartPageUI.EMPTY_CART_LINK);
        });
    }

    // ==========================================
    // NHÓM HÀM XÁC MINH (WEB-FIRST ASSERTIONS)
    // ==========================================
    async verifySuccessMessage(expectedText: string) {
        await this.step(`Xác minh thông báo thành công chứa: "${expectedText}"`, async () => {
            await this.expectContainsText(CartPageUI.SUCCESS_MESSAGE, expectedText);
        });
    }

    async verifyDiscountAndGrandTotal(expectedDiscount: string, expectedGrandTotal: string) {
        await this.step(`Xác minh giảm giá là "${expectedDiscount}" và tổng tiền là "${expectedGrandTotal}"`, async () => {
            await this.expectText(CartPageUI.DISCOUNT_TEXT, expectedDiscount);
            await this.expectText(CartPageUI.GRAND_TOTAL_TEXT, expectedGrandTotal);
        });
    }

    async verifyErrorMessage(expectedText: string) {
        await this.step(`Xác minh thông báo lỗi chung chứa: "${expectedText}"`, async () => {
            await this.expectContainsText(CartPageUI.ERROR_MESSAGE, expectedText);
        });
    }

    async verifyQuantityErrorMessage(expectedText: string) {
        await this.step(`Xác minh thông báo lỗi số lượng chứa: "${expectedText}"`, async () => {
            await this.expectContainsText(CartPageUI.ERROR_QRTY_MESSAGE, expectedText);
        });
    }

    async verifyEmptyCartMessage(expectedText: string) {
        await this.step(`Xác minh thông báo giỏ hàng trống chứa: "${expectedText}"`, async () => {
            await this.expectContainsText(CartPageUI.EMPTY_CART_TEXT, expectedText);
        });
    }
}