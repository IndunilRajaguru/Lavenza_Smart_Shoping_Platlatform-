<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include 'db.php';


$sql = "SELECT 
            c.categoryId,
            c.categoryName,
            COUNT(p.productId) AS productCount
        FROM category c
        LEFT JOIN product p ON c.categoryId = p.categoryId
        GROUP BY c.categoryId, c.categoryName
        ORDER BY c.categoryName ASC";


$result = $conn->query($sql);


if($result){

    $collections = [];

    while($row = $result->fetch_assoc()){

        $collections[] = $row;

    }

    echo json_encode([
        "success"=>true,
        "collections"=>$collections
    ]);

}else{

    echo json_encode([
        "success"=>false,
        "message"=>$conn->error
    ]);

}


$conn->close();

?>