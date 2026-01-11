import React from 'react';
import { SheetContent, SheetHeader, SheetTitle } from '../ui/sheet';
import { Button } from '../ui/button';
import CartItemsContent from './CartItemsContent';
import { useSelector } from 'react-redux';
import { Skeleton } from '../ui/skeleton';
import { useNavigate } from 'react-router-dom';

const CartWrapper = ({ cartItems, setOpenCartSheet }) => {
  const { isLoading } = useSelector((state) => state.shopCart);
  const navigate = useNavigate();

  const totalCartAmount =
    cartItems && cartItems.length > 0
      ? cartItems
          .reduce((sum, currentItem) => {
            const product = currentItem?.productId;
            const price =
              Number(product?.salePrice) > 0
                ? Number(product.salePrice)
                : Number(product?.price || 0);
            const quantity = Number(currentItem?.quantity || 0);
            return sum + price * quantity;
          }, 0)
          .toFixed(2)
      : '0.00';

  const skeletonCount =
    cartItems && cartItems.length > 0 ? cartItems.length : 3;

  return (
    <SheetContent className="bg-white text-gray-900 flex flex-col h-full rounded-t-2xl shadow-xl">
      {/* Header */}
      <SheetHeader className="border-b bg-gray-50 p-4 rounded-t-2xl shadow-sm">
        <SheetTitle className="text-center text-xl font-extrabold tracking-wide text-gray-800">
          🛒 Your Cart
        </SheetTitle>
      </SheetHeader>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto mt-4 space-y-4 px-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
        {isLoading ? (
          [...Array(skeletonCount)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4 animate-pulse">
              <Skeleton className="w-20 h-20 rounded-lg bg-gray-200" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-6 w-3/4 bg-gray-200" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-8 w-8 rounded-full bg-gray-200" />
                  <Skeleton className="h-6 w-6 bg-gray-200" />
                  <Skeleton className="h-8 w-8 rounded-full bg-gray-200" />
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <Skeleton className="h-6 w-16 bg-gray-200" />
                <Skeleton className="h-6 w-6 rounded-full bg-gray-200" />
              </div>
            </div>
          ))
        ) : cartItems && cartItems.length > 0 ? (
          cartItems.map((item) => (
            <CartItemsContent
              key={item._id || item.productId?._id || item.productId}
              cartItem={item}
            />
          ))
        ) : (
          <div className="flex flex-col justify-center items-center h-full text-center text-gray-500 mt-10">
            <img
              src="https://cdn-icons-png.flaticon.com/512/102/102661.png"
              alt="Empty Cart"
              className="w-20 mb-3 opacity-70"
            />
            <p className="text-base">Your cart is empty.</p>
          </div>
        )}
      </div>

      {/* Footer (Total + Checkout) */}
      <div className="border-t bg-gray-50 p-4 shadow-inner rounded-b-2xl">
        <div className="flex justify-between items-center font-semibold text-lg mb-3">
          <span>Total</span>
          <span className="text-gray-800">${totalCartAmount}</span>
        </div>

        <Button
          onClick={() => {
            navigate('/shop/checkout');
            setOpenCartSheet(false);
          }}
          disabled={isLoading || cartItems.length === 0}
          className="w-full bg-gradient-to-r from-gray-700 to-gray-400 text-white py-3 rounded-xl font-semibold hover:opacity-150 transition-all"
        >
          Proceed to Checkout
        </Button>
      </div>
    </SheetContent>
  );
};

export default CartWrapper;
