// // eslint-disable-next-line no-unused-vars
// import React, { useEffect } from 'react';
// import './ListProduct.css';
// import { useState } from 'react';
// import cross_icon from '../../assets/cross_icon.png';

// const ListProduct = () => {

//   const [allproducts,setAllProducts]=useState([]);

//   const fetchInfo=async ()=>{
//     await fetch('http://localhost:4000/allproducts')
//        .then((res)=>res.json()).then((data)=>{setAllProducts(data)});
//   }

//   useEffect(()=>{
//     fetchInfo();
//   },[])

//   const remove_product=async (id)=>{
//     await fetch('http://localhost:4000/removeproduct',{
//       method:'POST',
//       headers:{
//         Accept:'application/json',
//         'Content-Type':'application/json',

//       },
//       body:JSON.stringify({id:id})
//     })

//     // we  refreshing the updated product list 
//     await fetchInfo();
//   }
//   return (
//     <div className="list-product">
//       <h1>All Product List </h1>
//       <div className="listproduct-format-main">
//         <p>Products</p>
//         <p>Title</p>
//         <p>Old price</p>
//         <p>New price</p>
//         <p>Category</p>
//         <p>Remove</p>
//       </div>
//       <div className="listproduct-allproducts">
//         <hr/>

//         {allproducts.map((product,index)=>{
//           return<>  <div key={index} className="listproduct-format-main listproduct-format">
//            <img src={product.image}    alt=""   className="listproduct-product-icon"/>
//            <p>{product.name}</p>
//            <p>{product.old_price}</p>
//            <p>{product.new_price}</p>
//            <p>{product.category}</p>
//            <img onClick={()=>{remove_product(product.id)}}className='listproduct-remove-icon' src={cross_icon}/>
//           </div>
//           <hr/>
//           </>
//         })}
//       </div>
    
    
      
//     </div>
//   );
// }

// export default ListProduct;



// import React, { useEffect, useState } from "react";
// import "./ListProduct.css";
// import cross_icon from "../../assets/cross_icon.png";

// const ListProduct = () => {
//   const [allProducts, setAllProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch all products
//   const fetchInfo = async () => {
//     try {
//       const res = await fetch("http://localhost:4000/allproducts");
//       const data = await res.json();
//       setAllProducts(data);
//     } catch (error) {
//       console.error("Failed to fetch products:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchInfo();
//   }, []);

//   // Remove a product by ID
//   const removeProduct = async (id) => {
//     try {
//       await fetch("http://localhost:4000/removeproduct", {
//         method: "POST",
//         headers: { 
//           Accept: "application/json",
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ id }),
//       });

//       // Refresh the updated product list
//       fetchInfo();
//     } catch (error) {
//       console.error("Failed to delete product:", error);
//     }
//   };

//   return (
//     <div className="list-product">
//       <h1>All Product List</h1>

//       <div className="listproduct-format-main">
//         <p>Product</p>
//         <p>Title</p>
//         <p>Old Price</p>
//         <p>New Price</p>
//         <p>Category</p>
//         <p>Remove</p>
//       </div>

//       <div className="listproduct-allproducts">
//         <hr />

//         {loading && <p className="loading-text">Loading products...</p>}

//         {!loading && allProducts.length === 0 && (
//           <p className="no-products">No products found.</p>
//         )}

//         {allProducts.map((product) => (
//           <React.Fragment key={product.id}>
//             <div className="listproduct-format-main listproduct-format">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="listproduct-product-icon"
//               />

//               <p>{product.name}</p>
//               <p>{product.old_price}</p>
//               <p>{product.new_price}</p>
//               <p>{product.category}</p>

//               <img
//                 src={cross_icon}
//                 className="listproduct-remove-icon"
//                 alt="Remove"
//                 onClick={() => removeProduct(product.id)}
//               />
//             </div>
//             <hr />
//           </React.Fragment>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ListProduct;


import React, { useEffect, useState } from "react";
import "./ListProduct.css";
import cross_icon from "../../assets/cross_icon.png";

const ListProduct = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Your Render backend URL
  const BASE_URL = "https://e-commerce-mernappbackend-3.onrender.com";

  // Fetch all products
  const fetchInfo = async () => {
    try {
      const res = await fetch(`${BASE_URL}/allproducts`);
      const data = await res.json();
      setAllProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInfo();
  }, []);

  // Remove a product by ID
  const removeProduct = async (id) => {
    try {
      await fetch(`${BASE_URL}/removeproduct`, {
        method: "POST",
        headers: { 
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id }),
      });

      // Refresh the updated product list
      fetchInfo();
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  return (
    <div className="list-product">
      <h1>All Product List</h1>

      <div className="listproduct-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>

      <div className="listproduct-allproducts">
        <hr />

        {loading && <p className="loading-text">Loading products...</p>}

        {!loading && allProducts.length === 0 && (
          <p className="no-products">No products found.</p>
        )}

        {allProducts.map((product) => (
          <React.Fragment key={product.id}>
            <div className="listproduct-format-main listproduct-format">
              <img
                src={product.image}
                alt={product.name}
                className="listproduct-product-icon"
              />

              <p>{product.name}</p>
              <p>{product.old_price}</p>
              <p>{product.new_price}</p>
              <p>{product.category}</p>

              <img
                src={cross_icon}
                className="listproduct-remove-icon"
                alt="Remove"
                onClick={() => removeProduct(product.id)}
              />
            </div>
            <hr />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ListProduct;
