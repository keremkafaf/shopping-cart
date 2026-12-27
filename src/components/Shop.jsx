import { useEffect, useState } from "react";
import { Box, Button, Paper, Typography, Alert } from "@mui/material";
import { useNavigate } from "react-router";

import Cart from "./Cart";

const Shop = () => {
  const navigate = useNavigate();

  const [cart, addToCart] = useState([]);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (res.status >= 400) {
          throw new Error("server error");
        }
        return res.json();
      })
      .then((res) => {
        setData(res);
      })
      .catch((error) => {
        setError(error);
      })
      .finally(() => {
        setTimeout(() => setLoading(false), 350); // mockup delay for realism...
      });
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center", // horizontal centering
          alignItems: "center", // vertical centering
          minHeight: "100vh", // full viewport height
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
    console.log(`selected: ${id}`);

    // add item to the cart state
    addToCart((prevCart) => [...prevCart, id]);
  };
  const handleGoCart = () => {
    console.log(`redirecting to /cart/`);

    navigate("/cart"); // redirecting to ' localhost../cart '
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
      <Button
        variant="contained"
        sx={{
          position: "fixed",
          top: 16,
          right: 16,
          textTransform: "none",
          borderRadius: 2,
        }}
        onClick={() => handleGoCart()}
      >
        Go to cart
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
    </Box>
  );
};

export default Shop;
