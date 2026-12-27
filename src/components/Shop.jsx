import { useEffect, useState } from "react";
import { Box, Button, Paper, Typography, Alert } from "@mui/material";
import Cart from "./Cart";

const Shop = () => {
  const [cart, setCart] = useState([]);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (res.status >= 400) {
          throw new Error("server error");
        }
        return res.json();
      })
      .then((res) => setData(res))
      .catch((err) => setError(err))
      .finally(() => {
        setTimeout(() => setLoading(false), 350);
      });
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Alert variant="filled" severity="warning">
          Loading...
        </Alert>
      </Box>
    );
  }

  if (error) return <p>A network error was encountered</p>;

  const handleAddCart = (id) => {
    if (cart.includes(id)) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 1000);
      return;
    }

    setCart((prevCart) => [...prevCart, id]);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f0f7ff",
        p: 3,
      }}
    >
      {showAlert && (
        <Alert
          severity="error"
          sx={{
            position: "fixed",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1000,
          }}
        >
          You already have this in your cart
        </Alert>
      )}

      <Button
        variant="contained"
        sx={{
          position: "fixed",
          top: 16,
          right: 16,
          textTransform: "none",
          borderRadius: 2,
        }}
        onClick={() => setIsCartOpen(true)}
      >
        Go to cart ({cart.length})
      </Button>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 2,
          width: "100%",
          maxWidth: 800,
        }}
      >
        {data.map((item) => (
          <Paper
            key={item.id}
            elevation={0}
            sx={{
              height: 320,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              borderRadius: 3,
              bgcolor: "#ffffff",
              border: "1px solid #bbdefb",
              color: "#1565c0",
              "&:hover": { bgcolor: "#e3f2fd", borderColor: "#1976d2" },
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "70%",
                objectFit: "contain",
                padding: "8px",
                boxSizing: "border-box",
              }}
            />
            <Box
              sx={{
                height: "30%",
                p: 1.5,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Typography variant="body2" fontWeight={500} noWrap>
                {item.title}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography variant="subtitle2" fontWeight={700}>
                  ${item.price}
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  sx={{ textTransform: "none", borderRadius: 2 }}
                  onClick={() => handleAddCart(item.id)}
                >
                  Add to cart
                </Button>
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>

      {/* sending data and state as prop to switch drawer (sidebar) on/off */}
      <Cart
        open={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={data}
        setCart={setCart}
      />
    </Box>
  );
};

export default Shop;
