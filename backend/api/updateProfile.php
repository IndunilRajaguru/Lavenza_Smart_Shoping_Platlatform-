<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/database.php");

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "status" => false,
        "message" => "No data received"
    ]);
    exit();
}

$id = $data['id'];
$fullname = $data['fullname'];
$phone = $data['phone'];
$dob = $data['dob'];
$skinTone = $data['skinTone'];
$size = $data['size'];
$style = $data['style'];

$stmt = $conn->prepare("
UPDATE users
SET
    fullname = ?,
    phone = ?,
    dob = ?,
    skinTone = ?,
    size = ?,
    style = ?
WHERE id = ?
");

$stmt->bind_param(
    "ssssssi",
    $fullname,
    $phone,
    $dob,
    $skinTone,
    $size,
    $style,
    $id
);

if ($stmt->execute()) {

    echo json_encode([
        "status" => true,
        "message" => "Profile updated successfully"
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => $stmt->error
    ]);

}

$stmt->close();
$conn->close();

?>