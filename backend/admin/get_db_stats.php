<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
include 'db.php';

// පද්ධතියේ stats ගණනය කිරීම
$stats = array("total_products" => 0, "active_categories" => 0);

// මුළු නිෂ්පාදන ගණන
$res1 = $conn->query("SELECT COUNT(*) as count FROM product");
if ($res1) { $stats['total_products'] = $res1->fetch_assoc()['count']; }

// මුළු කාණ්ඩ ගණන (categories වෙනුවට category table එක)
$res2 = $conn->query("SELECT COUNT(*) as count FROM category");
if ($res2) { $stats['active_categories'] = $res2->fetch_assoc()['count']; }

echo json_encode($stats);
$conn->close();
?>