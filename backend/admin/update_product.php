<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");


$conn = new mysqli(
    "localhost",
    "root",
    "",
    "lavenza_db"
);


if($conn->connect_error){

    echo json_encode([
        "status"=>"error",
        "message"=>"Database connection failed"
    ]);

    exit();

}



$id          = $_POST['id'];
$name        = $_POST['name'];
$description = $_POST['description'];
$brand       = $_POST['brand'];
$price       = $_POST['price'];
$size        = $_POST['size'];
$color       = $_POST['color'];
$stockQty    = $_POST['stockQty'];
$status      = $_POST['status'];
$categoryId  = $_POST['categoryId'];





// Get old image

$getOld = $conn->prepare(
    "SELECT image FROM product WHERE productId=?"
);

$getOld->bind_param(
    "i",
    $id
);


$getOld->execute();


$result = $getOld->get_result();


$oldData = $result->fetch_assoc();


$oldImage = $oldData['image'];

$newImage = $oldImage;





// Image upload

if(isset($_FILES['image']) && $_FILES['image']['name']!=""){


    $imageName = time()."_".$_FILES['image']['name'];


    $targetPath = "../uploads/".$imageName;



    if(move_uploaded_file(
        $_FILES['image']['tmp_name'],
        $targetPath
    )){


        $newImage = $imageName;



        // Delete old image

        if($oldImage && file_exists("../uploads/".$oldImage)){

            unlink("../uploads/".$oldImage);

        }


    }


}






// Update query

$sql = "
UPDATE product SET

name=?,
description=?,
brand=?,
image=?,
price=?,
size=?,
color=?,
stockQty=?,
status=?,
categoryId=?

WHERE productId=?

";




$stmt = $conn->prepare($sql);



$stmt->bind_param(
    "ssssdsdsiii",
    $name,
    $description,
    $brand,
    $newImage,
    $price,
    $size,
    $color,
    $stockQty,
    $status,
    $categoryId,
    $id
);





if($stmt->execute()){


    echo json_encode([

        "status"=>"success",
        "message"=>"Product updated successfully"

    ]);


}
else{


    echo json_encode([

        "status"=>"error",
        "message"=>$stmt->error

    ]);


}




$conn->close();


?>