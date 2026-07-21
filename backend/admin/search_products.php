<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include 'db.php';


$keyword = isset($_GET['q']) ? trim($_GET['q']) : "";
$categoryId = isset($_GET['category']) ? trim($_GET['category']) : "";


$conditions = [];

if($keyword !== ""){

    $keywordEscaped = $conn->real_escape_string($keyword);

    $conditions[] = "(p.name LIKE '%$keywordEscaped%' OR p.brand LIKE '%$keywordEscaped%' OR c.categoryName LIKE '%$keywordEscaped%')";

}

if($categoryId !== ""){

    $categoryIdEscaped = intval($categoryId);

    $conditions[] = "p.categoryId = $categoryIdEscaped";

}


$whereClause = count($conditions) > 0 ? "WHERE " . implode(" AND ", $conditions) : "";


$sql = "SELECT 
            p.productId,
            p.name,
            p.brand,
            p.price,
            p.size,
            p.color,
            p.stockQty,
            p.image,
            c.categoryName
        FROM product p
        LEFT JOIN category c ON p.categoryId = c.categoryId
        $whereClause
        ORDER BY p.name ASC";


$result = $conn->query($sql);


if($result){

    $products = [];

    while($row = $result->fetch_assoc()){

        $products[] = $row;

    }

    echo json_encode($products);   // 👈 direct array (get_categories.php pattern එකට match කළා)

}else{

    echo json_encode([]);

}


$conn->close();

?>