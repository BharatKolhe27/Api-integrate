import { Box, Typography, TextField, Button } from "@mui/material"
import SearchIcon from "@mui/icons-material/Search"
import FilterListIcon from "@mui/icons-material/FilterList"
import AddIcon from "@mui/icons-material/Add"
import ProductsTable from "../components/ProductsTable"
import { useProducts } from "../hooks/useProducts"

export default function ProductsPage() {
  const { products, loading } = useProducts()

  if (loading) return <p>Loading...</p>

  return (
    <Box sx={{ padding: 4 }}>

      <Typography variant="h5" fontWeight="bold">
        All Products
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={3}>
        Complete overview of all products
      </Typography>

      {/* Toolbar */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 3
        }}
      >
        <TextField
          size="small"
          placeholder="Search products"
          InputProps={{
            startAdornment: <SearchIcon />
          }}
        />

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
          >
            Filter
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
          >
            Create Product
          </Button>
        </Box>
      </Box>

      <ProductsTable products={products} />

    </Box>
  )
}