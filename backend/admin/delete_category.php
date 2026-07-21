<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include "db.php";

if (!isset($_POST["categoryId"])) {

    echo json_encode([
        "success" => false,
        "message" => "Category ID missing."
    ]);

    exit;
}

$categoryId = intval($_POST["categoryId"]);

$sql = "DELETE FROM category
        WHERE categoryId=?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $categoryId);

if ($stmt->execute()) {

    echo json_encode([
        "success" => true,
        "message" => "Category deleted successfully."
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => $stmt->error
    ]);

}

$stmt->close();
$conn->close();

?>