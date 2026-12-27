import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import "./App.css";

import { useNavigate } from "react-router";

const theme = createTheme({
  palette: {
    primary: {
      main: "#007FFF",
      dark: "#0066CC",
    },
  },
});

function App() {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    console.log("Button was clicked. Going to the route /shop/");
    navigate("shop");
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          bgcolor: "#f4f6f8",
          p: { xs: 2, md: 4 },
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 1200,
            minHeight: { xs: "auto", md: 520 },
            borderRadius: 4,
            background: "linear-gradient(135deg, #007FFF 0%, #003A75 100%)",
            color: "white",
            p: { xs: 4, md: 8 },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 6,
            boxShadow: "0 20px 40px rgba(0, 127, 255, 0.2)",
          }}
        >
          <Box sx={{ maxWidth: 540 }}>
            <Chip
              label="NEW SEASON • DISCOUNTS UP TO 45%"
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.15)",
                color: "white",
                fontWeight: "bold",
                mb: 2,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "3.2rem" },
                lineHeight: 1.15,
                mb: 2,
              }}
            >
              It's time to find your drip!
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "rgba(255, 255, 255, 0.85)",
                fontSize: "1.1rem",
                mb: 4,
              }}
            >
              Acquire more than 45% discount with the brand new products of
              FakeStoreAPI.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                onClick={handleButtonClick}
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "white",
                  color: "primary.dark",
                  fontWeight: "bold",
                  px: 4,
                  py: 1.5,
                  "&:hover": { bgcolor: "#e6f2ff" },
                }}
              >
                Go to shop
              </Button>
            </Stack>
          </Box>

          <Box
            component="img"
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
            alt="Most Featured Product"
            sx={{
              width: { xs: "100%", md: 420 },
              height: { xs: 260, md: 360 },
              objectFit: "cover",
              borderRadius: 3,
              boxShadow: "0 16px 32px rgba(0,0,0,0.25)",
            }}
          />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
