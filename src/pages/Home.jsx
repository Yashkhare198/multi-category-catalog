import data from "../data/data.json";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Container,
  Chip,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";

function Home() {
  const navigate = useNavigate();

  const categoryColors = {
    Cars: "#FF6B6B",
    Bikes: "#4ECDC4",
    Phones: "#45B7D1",
    Computers: "#96CEB4",
  };

  const groupedData = useMemo(() => {
    return data.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {});
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f6f7fb" }}>
      <Box
        sx={{
          py: 6,
          textAlign: "center",
          background: "linear-gradient(135deg, #1976d2, #42a5f5)",
          color: "white",
        }}
      >
        <Typography variant="h3" fontWeight="700">
          Multi Category Catalog
        </Typography>
        <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
          Browse products by category
        </Typography>
      </Box>

      <Container maxWidth="xl" sx={{ py: 5 }}>
        {Object.keys(groupedData).map((category) => (
          <Box key={category} sx={{ mb: 6 }}>
            <Typography
              variant="h5"
              fontWeight="700"
              sx={{
                mb: 3,
                pl: 2,
                borderLeft: `6px solid ${categoryColors[category]}`,
                color: categoryColors[category],
              }}
            >
              {category} ({groupedData[category].length})
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                  lg: "repeat(4, 1fr)",
                },
                gap: 3,
              }}
            >
              {groupedData[category].map((item) => (
                <Card
                  key={item.itemname}
                  onClick={() =>
                    navigate(`/item/${encodeURIComponent(item.itemname)}`)
                  }
                  sx={{
                    cursor: "pointer",
                    borderRadius: 3,
                    overflow: "hidden",
                    boxShadow: 2,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    transition: "0.25s ease",

                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: 6,
                    },
                  }}
                >
                  <Chip
                    label={item.category}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      fontWeight: 600,
                      backgroundColor: categoryColors[item.category],
                      color: "#fff",
                      zIndex: 2,
                    }}
                  />

                  <Box
                    sx={{
                      height: 220,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "#fff",
                      p: 2,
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

                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="subtitle1" fontWeight="700">
                      {item.itemname}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {category}
                    </Typography>

                    <Chip
                      label={`${item.itemprops.length} Specs`}
                      size="small"
                      sx={{
                        mt: 1.5,
                        fontWeight: 600,
                        backgroundColor: "#f1f5f9",
                      }}
                    />
                  </CardContent>
                </Card>
              ))}
            </Box>

            <Divider sx={{ mt: 5 }} />
          </Box>
        ))}
      </Container>
    </Box>
  );
}

export default Home;
