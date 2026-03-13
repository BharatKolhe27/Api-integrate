import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Paper,
  TableContainer,
  Box
} from "@mui/material"
import type{ Productrow } from "../api/mapper"

type Props = {
  products: Productrow[]
}

const getStatusStyles = (status: string) => {
  switch (status) {
    case "In Progress":
      return {
        color: "#ea580c",
        bg: "rgba(249,115,22,0.1)",
        border: "rgba(249,115,22,0.2)",
        dot: "#f97316"
      }

    case "Cancelled":
      return {
        color: "#dc2626",
        bg: "rgba(220,38,38,0.1)",
        border: "rgba(220,38,38,0.2)",
        dot: "#ef4444"
      }

    case "Shipped":
      return {
        color: "#059669",
        bg: "rgba(5,150,105,0.1)",
        border: "rgba(5,150,105,0.2)",
        dot: "#10b981"
      }

    default:
      return {
        color: "#2563eb",
        bg: "rgba(37,99,235,0.1)",
        border: "rgba(37,99,235,0.2)",
        dot: "#3b82f6"
      }
  }
}

export default function ProductsTable({ products }: Props) {
  return (
    <TableContainer component={Paper}>
      <Table>

        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Product Name</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((p) => {

            // For demo we set a status
            const status = "In Progress"

            const styles = getStatusStyles(status)

            return (
              <TableRow key={p.id} hover>

                <TableCell>{p.id}</TableCell>

                <TableCell>{p.title}</TableCell>

                <TableCell>${p.price}</TableCell>

                <TableCell>{p.category}</TableCell>

                <TableCell>

                  <Chip
                    size="small"
                    label={
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5
                        }}
                      >
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            backgroundColor: styles.dot
                          }}
                        />

                        {status}

                      </Box>
                    }
                    sx={{
                      color: styles.color,
                      backgroundColor: styles.bg,
                      border: `1px solid ${styles.border}`,
                      borderRadius: "999px",
                      fontWeight: 500
                    }}
                  />

                </TableCell>

              </TableRow>
            )
          })}
        </TableBody>

      </Table>
    </TableContainer>
  )
}