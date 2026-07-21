import { useParams } from "react-router-dom";


export default function EditProduct(){

  const {id}=useParams();


  return(

    <div>

      <h1>
        Edit Product
      </h1>


      <p>
        Product ID : {id}
      </p>


    </div>

  );

}