import { useParams, useNavigate } from "react-router-dom";
import data from "../data/data.json";
import { Box, Typography, Card, Container, Button } from "@mui/material";

function DetailPage() {
  const { itemName } = useParams();
  const navigate = useNavigate();

  const item = data.find((i) => i.itemname === decodeURIComponent(itemName));

  const categoryColors = {
    Cars: "#FF6B6B",
    Bikes: "#4ECDC4",
    Phones: "#45B7D1",
    Computers: "#96CEB4",
  };

  if (!item) {
    return (
      <Container maxWidth="md">
        <Box sx={{ py: 8, textAlign: "center" }}>
          <Typography variant="h4" fontWeight="700" sx={{ mb: 2 }}>
            Item not found
          </Typography>

          <Button variant="contained" onClick={() => navigate("/")}>
            Back to Catalog
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f6f7fb" }}>
      <Box
        sx={{
          py: { xs: 4, md: 6 },
          textAlign: "center",
          background: "linear-gradient(135deg, #1976d2, #42a5f5)",
          color: "white",
        }}
      >
        <Typography
          variant="h3"
          fontWeight="700"
          sx={{ fontSize: { xs: "1.8rem", md: "3rem" } }}
        >
          Product Details
        </Typography>
      </Box>

      <Container maxWidth="xl" sx={{ py: { xs: 3, md: 6 } }}>
        <Button
          onClick={() => navigate("/")}
          variant="outlined"
          sx={{
            mb: { xs: 3, md: 4 },
            fontWeight: 600,
            borderRadius: 2,
            textTransform: "none",
            borderColor: "#1976d2",
            color: "#1976d2",
          }}
        >
          ← Back to Home
        </Button>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: { xs: 3, md: 5 },
            alignItems: "start",
          }}
        >
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              overflow: "hidden",
              bgcolor: "#fff",
            }}
          >
            <Box
              sx={{
                height: { xs: 260, sm: 320, md: 420 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: { xs: 1.5, md: 2 },
              }}
            >
              <Box
                component="img"
                src={item.image}
                alt={item.itemname}
                sx={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>
          </Card>

          <Box>
            <Typography
              variant="h4"
              fontWeight="700"
              sx={{
                mb: 2,
                fontSize: { xs: "1.5rem", md: "2.2rem" },
              }}
            >
              {item.itemname}
            </Typography>

            <Box
              sx={{
                display: "inline-block",
                px: 2,
                py: 1,
                borderRadius: 2,
                backgroundColor: categoryColors[item.category],
                color: "white",
                fontWeight: 700,
                mb: 3,
              }}
            >
              {item.category}
            </Box>

            <Typography variant="h6" fontWeight="700" sx={{ mb: 2 }}>
              Specifications
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {item.itemprops.map((prop, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "140px 1fr",
                      md: "160px 1fr",
                    },
                    gap: 1.5,
                    pb: 2,
                    borderBottom:
                      index === item.itemprops.length - 1
                        ? "none"
                        : "1px solid #e8e8e8",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: categoryColors[item.category],
                      textTransform: "uppercase",
                      fontSize: "0.8rem",
                    }}
                  >
                    {prop.label}
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 600,
                      color: "#333",
                      fontSize: { xs: "0.9rem", md: "1rem" },
                    }}
                  >
                    {prop.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default DetailPage;
