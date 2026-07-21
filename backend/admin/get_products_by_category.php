<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include 'db.php';


if(isset($_GET['categoryId'])){


    $categoryId = intval($_GET['categoryId']);


    $sql = "SELECT 
                productId,
                name,
                brand,
                price,
                stockQty,
                image
            FROM product
            WHERE categoryId = $categoryId
            ORDER BY name ASC";


    $result = $conn->query($sql);


    if($result){

        $products = [];

        while($row = $result->fetch_assoc()){

            $products[] = $row;

        }

        echo json_encode([
            "success"=>true,
            "products"=>$products
        ]);

    }else{

        echo json_encode([
            "success"=>false,
            "message"=>$conn->error
        ]);

    }


}else{

    echo json_encode([
        "success"=>false,
        "message"=>"categoryId missing"
    ]);

}


$conn->close();

?>