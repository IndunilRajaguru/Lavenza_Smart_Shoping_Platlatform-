<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/database.php");

$data = json_decode(file_get_contents("php://input"), true);

// Check whether data was sent
if (!$data) {
    echo json_encode([
        "status" => false,
        "message" => "No data received. This API must be called from React using POST."
    ]);
    exit();
}

$fullname = $data['name'];
$email = $data['email'];
$phone = $data['phone'];
$password = password_hash($data['password'], PASSWORD_DEFAULT);

// Check email
$check = $conn->prepare("SELECT id FROM users WHERE email=?");
$check->bind_param("s", $email);
$check->execute();

$result = $check->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "status" => false,
        "message" => "Email already exists"
    ]);
    exit();
}

$stmt = $conn->prepare("INSERT INTO users(fullname,email,phone,password)
VALUES(?,?,?,?)");

$stmt->bind_param("ssss",$fullname,$email,$phone,$password);

if($stmt->execute()){

    echo json_encode([
        "status"=>true,
        "message"=>"Registration Successful"
    ]);

}else{

    echo json_encode([
        "status"=>false,
        "message"=>$stmt->error
    ]);

}

$conn->close();

?>