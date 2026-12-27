import { useLocation } from "react-router";
import { Drawer, Box, Typography, IconButton } from "@mui/material";

const Cart = ({ open, onClose, cart }) => {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 320, p: 2 }}>
        <Typography variant="h6" fontWeight={700} mb={2}>
          My Cart ({cart.length})
        </Typography>

        {cart.length === 0 ? (
          <Typography color="text.secondary">
            Your cart is currently empty.
          </Typography>
        ) : (
          cart.map((id) => <Typography key={id}>Item ID: {id}</Typography>)
        )}
      </Box>
    </Drawer>
  );
};

export default Cart;
