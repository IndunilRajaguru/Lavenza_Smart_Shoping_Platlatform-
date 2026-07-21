<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");



$conn = new mysqli(
    "localhost",
    "root",
    "",
    "lavenza"
);



if($conn->connect_error){

    echo json_encode([
        "status"=>"error",
        "message"=>"Database connection failed"
    ]);

    exit();

}





if(!isset($_GET['id'])){


    echo json_encode([

        "status"=>"error",
        "message"=>"Product ID missing"

    ]);

    exit();

}



$id = $_GET['id'];





$sql = "
SELECT 
productId,
name,
description,
brand,
image,
price,
size,
color,
stockQty,
status,
categoryId

FROM product

WHERE productId=?

";



$stmt = $conn->prepare($sql);


$stmt->bind_param(
    "i",
    $id
);



$stmt->execute();



$result = $stmt->get_result();





if($result->num_rows > 0){


    $product = $result->fetch_assoc();



    echo json_encode([

        "status"=>"success",
        "product"=>$product

    ]);



}
else{


    echo json_encode([

        "status"=>"error",
        "message"=>"Product not found"

    ]);



}






$conn->close();


?>