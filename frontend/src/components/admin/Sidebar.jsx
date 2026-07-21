import {
  LayoutDashboard,
  Package,
  Layers,
  Warehouse,
  ShoppingCart,
  Users,
  Settings,
  LogOut
} from "lucide-react";


import { NavLink } from "react-router-dom";



export default function Sidebar(){


const menuItems=[

{
name:"Dashboard",
path:"/admin/dashboard",
icon:<LayoutDashboard size={20}/>
},

{
name:"Products",
path:"/admin/products",
icon:<Package size={20}/>
},

{
name:"Categories",
path:"/admin/categories",
icon:<Layers size={20}/>
},

{
name:"Inventory",
path:"/admin/inventory",
icon:<Warehouse size={20}/>
},

{
name:"Orders",
path:"/admin/orders",
icon:<ShoppingCart size={20}/>
},

{
name:"Customers",
path:"/admin/customers",
icon:<Users size={20}/>
},

{
name:"Settings",
path:"/admin/settings",
icon:<Settings size={20}/>
}

];



return(

<aside

style={{

width:"250px",
background:"#111827",
color:"white",
padding:"20px"

}}

>


<h2>
Lavenza
</h2>



<div style={{marginTop:"30px"}}>


{
menuItems.map((item)=>(

<NavLink

key={item.name}

to={item.path}


style={({isActive})=>({

display:"flex",
alignItems:"center",
gap:"12px",

padding:"12px",

marginBottom:"8px",

borderRadius:"8px",

color:"white",

textDecoration:"none",

background:isActive
?
"#2563eb"
:
"transparent"

})}

>

{item.icon}

{item.name}


</NavLink>


))
}


</div>



<button

style={{

marginTop:"40px",

width:"100%",

padding:"12px",

background:"#dc2626",

color:"white",

border:"none",

borderRadius:"8px",

display:"flex",

gap:"10px",

alignItems:"center"

}}

>

<LogOut size={20}/>

Logout

</button>



</aside>


);


}