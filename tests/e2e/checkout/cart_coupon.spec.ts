import { test } from '../../base/BaseTest';
import cartData from '../../data/cart_coupon.json';

// DÒNG BÙA CHÚ: Ép Playwright KHÔNG dùng "login session" cho riêng file này.
// Trình duyệt sẽ mở lên ở trạng thái trắng bóc (như ẩn danh).
test.use({ storageState: { cookies: [], origins: [] } });

// Ép các test trong file này chạy tuần tự từng cái một (dùng chung 1 tài khoản session login)
test.describe.configure({ mode: 'serial' });

test.describe('Cart & Coupon Code Feature', () => {

    // Dọn sạch giỏ hàng SAU MỖI BÀI TEST (dù pass hay fail)
    test.afterEach(async ({ cartPage }) => {
        await cartPage.clearCart();
    });

    // Trước mỗi bài test, luôn xuất phát từ trang Mobile
    test.beforeEach(async ({ mobilePage }) => {
        await mobilePage.goToMobilePage();
    });

    test('TC_05: Verify Discount Coupon works correctly', async ({ mobilePage, cartPage }) => {
    await mobilePage.clickAddToCartSonyXperia();
    await cartPage.verifySuccessMessage(cartData.messages.add_to_cart_success);

    await cartPage.enterQuantity(cartData.valid_coupon.quantity);
    await cartPage.enterCouponCode(cartData.valid_coupon.code);
    await cartPage.clickApplyCoupon();

    await cartPage.verifyDiscountAndGrandTotal(
        cartData.valid_coupon.discount_amount,
        cartData.valid_coupon.grand_total
    );
});

    test('TC_06: Verify Error Message for Invalid Coupon Code', async ({ mobilePage, cartPage }) => {
        await mobilePage.clickAddToCartSonyXperia();

        await cartPage.enterCouponCode(cartData.invalid_coupon.code);
        await cartPage.clickApplyCoupon();

        await cartPage.verifyErrorMessage(cartData.invalid_coupon.error_message);
    });

    test('TC_07: Verify Error Message for Invalid Quantity', async ({ mobilePage, cartPage }) => {
        await mobilePage.clickAddToCartSonyXperia();

        await cartPage.enterQuantity(cartData.invalid_quantity.qty);

        await cartPage.verifyQuantityErrorMessage(cartData.invalid_quantity.qty_error_message);
        await cartPage.verifyErrorMessage(cartData.invalid_quantity.general_error_message);

        await cartPage.clickEmptyCart();
        await cartPage.verifyEmptyCartMessage(cartData.messages.empty_cart);
    });
});