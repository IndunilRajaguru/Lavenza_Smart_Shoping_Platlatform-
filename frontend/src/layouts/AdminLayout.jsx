import { Outlet } from "react-router-dom";

import Sidebar from "../components/admin/Sidebar";
import Navbar from "../components/admin/Navbar";


export default function AdminLayout(){

  return(

    <div
      style={{
        display:"flex",
        minHeight:"100vh"
      }}
    >


      <Sidebar />


      <div
        style={{
          flex:1
        }}
      >


        <Navbar />


        <main
          style={{
            padding:"20px",
            background:"#f3f4f6",
            minHeight:"calc(100vh - 60px)"
          }}
        >

          <Outlet />

        </main>


      </div>


    </div>

  );

}