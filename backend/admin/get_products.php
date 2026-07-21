<?php
header("Content-Type: application/json");
include "db.php";

$sql = "SELECT
            p.productId,
            p.name,
            p.brand,
            p.image,
            p.price,
            p.size,
            p.color,
            p.stockQty,
            p.status,
            c.categoryName
        FROM product p
        LEFT JOIN category c
            ON p.categoryId = c.categoryId
        ORDER BY p.productId DESC";

$result = $conn->query($sql);

$products = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $products[] = $row;
    }
}

echo json_encode($products);

$conn->close();
?>