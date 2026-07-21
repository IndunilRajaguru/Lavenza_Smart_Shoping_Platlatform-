<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include "db.php";

if(isset($_GET['id'])) {

    $id = intval($_GET['id']);

    $sql = "SELECT 
                p.productId,
                p.name,
                p.description,
                p.brand,
                p.image,
                p.price,
                p.size,
                p.color,
                p.stockQty,
                p.status,
                p.categoryId,
                c.categoryName
            FROM product p
            LEFT JOIN category c 
            ON p.categoryId = c.categoryId
            WHERE p.productId = $id";

    $result = $conn->query($sql);

    if($result && $result->num_rows > 0){

        echo json_encode([
            "success"=>true,
            "product"=>$result->fetch_assoc()
        ]);

    }else{

        echo json_encode([
            "success"=>false,
            "message"=>"Product not found"
        ]);

    }

}else{

    echo json_encode([
        "success"=>false,
        "message"=>"ID missing"
    ]);

}

$conn->close();

?>