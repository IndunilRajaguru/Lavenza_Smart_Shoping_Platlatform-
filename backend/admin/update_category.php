<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include "db.php";

if (!isset($_POST["categoryId"]) || !isset($_POST["categoryName"])) {
    echo json_encode([
        "success" => false,
        "message" => "Required fields missing."
    ]);
    exit;
}

$categoryId = intval($_POST["categoryId"]);
$categoryName = trim($_POST["categoryName"]);

$sql = "UPDATE category
        SET categoryName=?
        WHERE categoryId=?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("si", $categoryName, $categoryId);

if ($stmt->execute()) {

    echo json_encode([
        "success" => true,
        "message" => "Category updated successfully."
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