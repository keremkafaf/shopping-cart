import {
  Drawer,
  Box,
  Typography,
  Button,
  IconButton,
  Tooltip,
  Divider,
  Alert,
} from "@mui/material";
import { useState } from "react";

const Cart = ({ open, onClose, cart, setCart, products }) => {
  const [showSuccess, setShowSuccess] = useState(false);

  const cartItems = products.filter((product) => cart.includes(product.id));

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleOrderNow = () => {
    setCart([]);
    onClose();
  };

  const handleRemoveItem = (id) => {
    setCart((prevCart) => prevCart.filter((itemId) => itemId !== id));
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: 320,
          height: "100%",
          p: 2,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography variant="h6" fontWeight={700} mb={2}>
          My Cart ({cartItems.length})
        </Typography>

        <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
          {cartItems.length === 0 ? (
            <Typography color="text.secondary">
              Your cart is currently empty.
            </Typography>
          ) : (
            cartItems.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 1.5,
                  gap: 1,
                }}
              >
                <Typography variant="body2" noWrap sx={{ flex: 1 }}>
                  {item.title}
                </Typography>

                <Typography variant="body2" fontWeight={700} sx={{ mr: 0.5 }}>
                  ${item.price.toFixed(2)}
                </Typography>

                <Tooltip title="Remove item">
                  <IconButton
                    size="small"
                    color="error"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => handleRemoveItem(item.id)}
                    sx={{
                      opacity: 0.7,
                      transition: "opacity 0.2s, background-color 0.2s",
                      "&:hover": {
                        opacity: 1,
                        bgcolor: "rgba(211, 47, 47, 0.08)",
                      },
                    }}
                  >
                    ✕
                  </IconButton>
                </Tooltip>
              </Box>
            ))
          )}
        </Box>

        {cartItems.length > 0 && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography variant="subtitle1" fontWeight={600}>
                Total
              </Typography>
              <Typography variant="subtitle1" fontWeight={700}>
                ${totalPrice.toFixed(2)}
              </Typography>
            </Box>
          </>
        )}

        <Button
          variant="contained"
          fullWidth
          disabled={cartItems.length === 0}
          sx={{ textTransform: "none", borderRadius: 2 }}
          onClick={handleOrderNow}
        >
          Order Now
        </Button>
      </Box>
    </Drawer>
  );
};

export default Cart;
