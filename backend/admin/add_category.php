<?php
include 'db.php';

header("Content-Type: application/json");

if (isset($_POST['categoryName'])) {

    $categoryName = $conn->real_escape_string($_POST['categoryName']);

    $sql = "INSERT INTO category (categoryName)
            VALUES ('$categoryName')";

    if ($conn->query($sql)) {

        echo json_encode([
            "success" => true,
            "message" => "Category added successfully"
        ]);

    } else {

        echo json_encode([
            "success" => false,
            "message" => $conn->error
        ]);

    }

} else {

    echo json_encode([
        "success" => false,
        "message" => "Category Name is required"
    ]);

}

$conn->close();
?>