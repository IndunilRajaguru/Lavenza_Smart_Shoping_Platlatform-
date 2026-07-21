<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/database.php");

// Read JSON data
$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data['id'])) {
    echo json_encode([
        "status" => false,
        "message" => "User ID is required"
    ]);
    exit();
}

$id = $data['id'];

// Get user details
$stmt = $conn->prepare("
SELECT
    id,
    fullname,
    email,
    phone,
    dob,
    skinTone,
    size,
    style,
    profileImage
FROM users
WHERE id = ?
");

$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows > 0) {

    $user = $result->fetch_assoc();

    echo json_encode([
        "status" => true,
        "user" => $user
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "User not found"
    ]);

}

$stmt->close();
$conn->close();

?>