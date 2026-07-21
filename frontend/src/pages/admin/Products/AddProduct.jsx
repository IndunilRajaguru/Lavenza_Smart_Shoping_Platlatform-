import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export default function AddProduct() {


  const navigate = useNavigate();


  const API =
    "http://localhost/Lavenza_Final/backend/admin/";



  const [categories,setCategories] = useState([]);

  const [image,setImage] = useState(null);



  const sizes = [
    "XS",
    "S",
    "M",
    "L",
    "XL",
    "XXL"
  ];



  const colors = [

    {
      name:"Black",
      code:"#000000"
    },

    {
      name:"White",
      code:"#FFFFFF"
    },

    {
      name:"Red",
      code:"#FF0000"
    },

    {
      name:"Pink",
      code:"#FFC0CB"
    },

    {
      name:"Blue",
      code:"#0000FF"
    },

    {
      name:"Green",
      code:"#008000"
    },

    {
      name:"Purple",
      code:"#800080"
    }

  ];




  const [product,setProduct] = useState({

    name:"",
    brand:"",
    categoryId:"",
    price:"",
    stock:"",
    size:"",
    color:"",
    description:"",
    status:"Active"

  });






  // Load Categories

  useEffect(()=>{


    fetch(API+"get_categories.php")

    .then(res=>res.json())

    .then(data=>{

      setCategories(data);

    })

    .catch(err=>{

      console.log(
        "Category Error:",
        err
      );

    });


  },[]);







  const handleChange=(e)=>{


    setProduct({

      ...product,

      [e.target.name]:e.target.value

    });


  };









  const selectSize=(size)=>{


    setProduct({

      ...product,

      size:size

    });


  };







  const selectColor=(color)=>{


    setProduct({

      ...product,

      color:color

    });


  };








  const handleSubmit=async(e)=>{


    e.preventDefault();



    const formData = new FormData();



    Object.keys(product).forEach(key=>{


      formData.append(
        key,
        product[key]
      );


    });




    if(image){

      formData.append(
        "image",
        image
      );

    }






    try{


      const response = await fetch(

        API+"add_product.php",

        {

          method:"POST",

          body:formData

        }

      );




      const result =
      await response.json();




      console.log(result);




      if(result.success){


        alert(
          "Product Added Successfully"
        );


        navigate(
          "/admin/products"
        );


      }
      else{


        alert(
          result.message
        );


      }



    }

    catch(error){


      console.log(
        "Submit Error:",
        error
      );


      alert(
        "Server Error"
      );


    }


  };









  return (

    <div
    style={{
      padding:"30px"
    }}
    >


    <h1>
      Add Women's Product
    </h1>





    <form onSubmit={handleSubmit}>



      <input

      type="text"

      name="name"

      placeholder="Dress Name"

      value={product.name}

      onChange={handleChange}

      />



      <br/><br/>





      <input

      type="text"

      name="brand"

      placeholder="Brand"

      value={product.brand}

      onChange={handleChange}

      />



      <br/><br/>






      <select

      name="categoryId"

      value={product.categoryId}

      onChange={handleChange}

      >


      <option value="">
        Select Category
      </option>


      {
        categories.map(cat=>(

          <option

          key={cat.categoryId}

          value={cat.categoryId}

          >

          {cat.categoryName}

          </option>


        ))
      }


      </select>




      <br/><br/>








      <input

      type="number"

      name="price"

      placeholder="Price"

      value={product.price}

      onChange={handleChange}

      />



      <br/><br/>







      <input

      type="number"

      name="stock"

      placeholder="Stock Qty"

      value={product.stock}

      onChange={handleChange}

      />



      <br/><br/>









      <h3>
        Select Size
      </h3>



      {
        sizes.map(size=>(


          <button

          type="button"

          key={size}

          onClick={()=>selectSize(size)}

          style={{

            margin:"5px",

            padding:"10px",

            background:
            product.size===size
            ?"black"
            :"white",

            color:
            product.size===size
            ?"white"
            :"black"

          }}

          >

          {size}

          </button>


        ))
      }




      <br/><br/>







      <h3>
        Select Color
      </h3>





      <div
      style={{
        display:"flex",
        gap:"15px"
      }}
      >



      {
        colors.map(color=>(


          <div

          key={color.name}

          onClick={()=>selectColor(color.name)}

          style={{

            width:"35px",

            height:"35px",

            borderRadius:"50%",

            background:color.code,

            cursor:"pointer",

            border:
            product.color===color.name
            ?
            "4px solid black"
            :
            "1px solid gray"

          }}

          >

          </div>



        ))
      }



      </div>




      <br/>

      <p>
        Selected Color : {product.color}
      </p>







      <textarea

      name="description"

      placeholder="Description"

      value={product.description}

      onChange={handleChange}

      />




      <br/><br/>








      <select

      name="status"

      value={product.status}

      onChange={handleChange}

      >

      <option value="Active">
        Active
      </option>


      <option value="Inactive">
        Inactive
      </option>


      </select>






      <br/><br/>







      <input

      type="file"

      accept="image/*"

      onChange={(e)=>
        setImage(e.target.files[0])
      }

      />




      <br/><br/>






      <button type="submit">

        Save Product

      </button>






    </form>


    </div>

  );

}