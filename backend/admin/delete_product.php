<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$productId = intval($data["productId"]);

$sql = "DELETE FROM product WHERE productId = $productId";

if ($conn->query($sql)) {
    echo json_encode([
        "success" => true,
        "message" => "Product deleted successfully."
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => $conn->error
    ]);
}

$conn->close();
?>