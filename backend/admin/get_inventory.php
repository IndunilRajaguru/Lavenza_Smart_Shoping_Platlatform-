<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include 'db.php';


$sql = "SELECT 
            i.inventoryId AS id,
            p.productId,
            p.name AS product_name,
            p.size,
            p.color,
            i.stocklevel AS stock,
            i.lastUpdated,
            CASE 
                WHEN i.stocklevel > 10 THEN 'In Stock'
                WHEN i.stocklevel > 0 THEN 'Low Stock'
                ELSE 'Out of Stock'
            END AS status
        FROM inventory i 
        JOIN product p ON i.productId = p.productId 
        ORDER BY i.stocklevel ASC";


$result = $conn->query($sql);


if($result){

    $inventory = [];

    while($row = $result->fetch_assoc()){

        $inventory[] = $row;

    }

    echo json_encode([
        "success"=>true,
        "inventory"=>$inventory
    ]);

}else{

    echo json_encode([
        "success"=>false,
        "message"=>$conn->error
    ]);

}


$conn->close();

?>