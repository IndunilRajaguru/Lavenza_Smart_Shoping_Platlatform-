<?php
include 'db.php';

header("Content-Type: application/json");

$sql = "SELECT categoryId, categoryName
        FROM category
        ORDER BY categoryId DESC";

$result = $conn->query($sql);

$categories = [];

while ($row = $result->fetch_assoc()) {
    $categories[] = $row;
}

echo json_encode($categories);

$conn->close();
?>