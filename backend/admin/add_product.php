<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit();
}


include "db.php";



if(
    isset($_POST['name']) &&
    isset($_POST['price']) &&
    isset($_POST['stock'])
){


    $name = $conn->real_escape_string($_POST['name']);

    $brand = $conn->real_escape_string($_POST['brand']);

    $categoryId = intval($_POST['categoryId']);

    $price = floatval($_POST['price']);

    $stock = intval($_POST['stock']);

    $description = $conn->real_escape_string($_POST['description']);

    $status = $conn->real_escape_string($_POST['status']);



    // Size

    $size = isset($_POST['size'])
        ?
        $conn->real_escape_string($_POST['size'])
        :
        "M";



    // Color

    $color = isset($_POST['color'])
        ?
        $conn->real_escape_string($_POST['color'])
        :
        "Black";






    /*
        IMAGE UPLOAD
    */


    $imageName = "default_product.png";


    if(
        isset($_FILES['image']) &&
        $_FILES['image']['error'] == 0
    ){


        $uploadFolder = "../uploads/";


        if(!is_dir($uploadFolder)){

            mkdir(
                $uploadFolder,
                0777,
                true
            );

        }



        $imageName =
        time()
        .
        "_"
        .
        basename(
            $_FILES['image']['name']
        );



        $target =
        $uploadFolder.$imageName;



        if(
            !move_uploaded_file(
                $_FILES['image']['tmp_name'],
                $target
            )
        ){


            echo json_encode([

                "success"=>false,

                "message"=>"Image upload failed"

            ]);

            exit();

        }


    }








    /*
        INSERT PRODUCT
    */


    $sql = "

    INSERT INTO product

    (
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
    )

    VALUES

    (
        '$name',
        '$description',
        '$brand',
        '$imageName',
        '$price',
        '$size',
        '$color',
        '$stock',
        '$status',
        '$categoryId'
    )

    ";






    if($conn->query($sql)){


        $productId =
        $conn->insert_id;






        /*
            INSERT INVENTORY
        */


        $inventorySql = "

        INSERT INTO inventory

        (
            productId,
            stockIn,
            stockOut,
            currentStock
        )

        VALUES

        (
            '$productId',
            '$stock',
            0,
            '$stock'
        )

        ";




        $conn->query($inventorySql);






        echo json_encode([


            "success"=>true,

            "message"=>"Product Added Successfully",

            "productId"=>$productId


        ]);




    }
    else{


        echo json_encode([

            "success"=>false,

            "message"=>$conn->error

        ]);


    }




}
else{


    echo json_encode([


        "success"=>false,

        "message"=>"Required fields missing"


    ]);

}



$conn->close();


?>