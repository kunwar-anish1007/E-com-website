import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../ui/button";
import { Minus, Plus, Trash } from "lucide-react";
import { deleteCartItem, fetchCartItems, updateCartItems } from "@/store/shop/cart-slice";
import { toast } from "sonner";

const CartItemsContent = React.memo(({ cartItem }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  if (!cartItem) return null;
  const product = cartItem.productId;
  if (!product) return null;

  const price = Number(product?.salePrice) > 0 ? Number(product.salePrice) : Number(product?.price || 0);
  const quantity = Number(cartItem?.quantity) || 1;
  const total = isNaN(price) || isNaN(quantity) ? "0.00" : (price * quantity).toFixed(2);
  const userId = user?.userId;

  const handleCartItemDelete = async () => {
    if (!userId || !product._id) return;
    const result = await dispatch(deleteCartItem({ userId, productId: product._id }));
    if (result?.payload?.success) {
      toast.success(result.payload.message || "Cart item deleted successfully", { duration: 3000, position: "top-center" });
      dispatch(fetchCartItems(userId));
    }
  };

  const handleCartQuantity = (cartItem, action) => {
    if (!userId || !product._id) return;

    const currentQuantity = Number(cartItem?.quantity) || 1;
    const totalStock = Number(product?.totalStock) || 0;
    let updatedQuantity = currentQuantity;

    if (action === "plus") {
      if (currentQuantity + 1 > totalStock) {
        toast.error(`Only ${totalStock} items available. You've already added ${currentQuantity}.`, {
          duration: 3000,
          position: "top-center",
        });
        return;
      }
      updatedQuantity = currentQuantity + 1;
    }

    if (action === "minus") {
      updatedQuantity = Math.max(1, currentQuantity - 1);
    }

    dispatch(updateCartItems({ userId, productId: product._id, quantity: updatedQuantity })).then((data) => {
      if (data?.payload?.success) {
        toast.success(data.payload.message || "Cart updated successfully", { duration: 3000, position: "top-center" });
        dispatch(fetchCartItems(userId));
      }
    });
  };

  return (
    <div className="flex items-center justify-between p-4 mb-4 bg-gradient-to-r from-purple-50 to-pink-50 shadow-lg rounded-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 border border-pink-200">
      {/* Product Image */}
      <img
        src={product?.image}
        alt={product?.title}
        className="w-24 h-24 object-cover rounded-xl border border-gray-300 transition-transform duration-300 hover:scale-105"
      />

      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-between ml-4">
        <h3 className="text-lg font-bold uppercase text-purple-900 hover:text-pink-600 transition-colors duration-300">{product?.title}</h3>
        <p className="text-sm text-gray-600 mt-1">Price: <span className="font-semibold text-purple-800">${price.toFixed(2)}</span></p>

        {/* Quantity Controls */}
        <div className="flex items-center mt-3 space-x-3">
          <Button
            disabled={quantity === 1}
            onClick={() => handleCartQuantity(cartItem, "minus")}
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full flex items-center justify-center bg-purple-100 hover:bg-purple-200 text-purple-700 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <Minus className="w-4 h-4" />
          </Button>

          <span className="font-semibold text-purple-900">{quantity}</span>

          <Button
            onClick={() => handleCartQuantity(cartItem, "plus")}
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full flex items-center justify-center bg-purple-100 hover:bg-purple-200 text-purple-700 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Total & Delete */}
      <div className="flex flex-col items-center ml-4 space-y-2">
        <p className="font-semibold text-purple-900 text-lg">${total}</p>
        <Trash
          onClick={handleCartItemDelete}
          className="cursor-pointer hover:text-red-500 transition-colors duration-300 transform hover:scale-110"
          size={22}
        />
      </div>
    </div>
  );
});

export default CartItemsContent;
