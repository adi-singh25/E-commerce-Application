
// import React from 'react';
// import './Sidebar.css';
// import { Link } from 'react-router-dom';

// import add_product_icon from '../../assets/Product_Cart.svg';
// import list_product_icon from '../../assets/Product_list_icon.svg';
// import order_list_icon from '../../assets/order_list_icon (2).png'; // <-- Add your actual order icon here

// const Sidebar = () => {
//   return (
//     <div className='sidebar'>
//       <Link to='/addproduct' style={{ textDecoration: 'none' }}>
//         <div className="sidebar-item">
//           <img src={add_product_icon} alt="Add Product" />
//           <p>Add Product</p>
//         </div>
//       </Link>

//       <Link to='/listproduct' style={{ textDecoration: 'none' }}>
//         <div className="sidebar-item">
//           <img src={list_product_icon} alt="Product List" />
//           <p>Product List</p>
//         </div>
//       </Link>

//       <Link to='/orderplacedList' style={{ textDecoration: 'none' }}>
//         <div className="sidebar-item">
//           <img src={order_list_icon} alt="Order List" />
//           <p>OrderPlacedList</p>
//         </div>
//       </Link>
//     </div>
//   );
// };

// export default Sidebar;












// import React from 'react';
// import './Sidebar.css';
// import {Link} from 'react-router-dom';
// import add_product_icon from '../../assets/Product_Cart.svg'
// import list_product_icon from '../../assets/Product_list_icon.svg'

// const Sidebar = () => {
//   return (
//     <div className='sidebar'>
//         <Link to={'/addproduct'} style={{textDecoration:"none"}}>
//         <div className="sidebar-item">
//             <img src={add_product_icon} alt="" />
//             <p>Add Product</p>
//         </div>


//         </Link>

//         <Link to={'/listproduct'} style={{textDecoration:"none"}}>
//         <div className="sidebar-item">
//             <img src={list_product_icon} alt="" />
//             <p>Product List</p>
//         </div>


//         </Link>
      
//     </div>
//   );
// }

// export default Sidebar;



// eslint-disable-next-line no-unused-vars
import React from 'react';
import './Sidebar.css';
import { NavLink } from 'react-router-dom';

import add_product_icon from '../../assets/Product_Cart.svg';
import list_product_icon from '../../assets/Product_list_icon.svg';
import order_list_icon from '../../assets/order_list_icon (2).png';

const Sidebar = () => {
  return (
    <div className='sidebar'>
      
      <NavLink to='/addproduct' className="sidebar-item">
        <img src={add_product_icon} alt="Add Product" />
        <p>Add Product</p>
      </NavLink>

      <NavLink to='/listproduct' className="sidebar-item">
        <img src={list_product_icon} alt="Product List" />
        <p>Product List</p>
      </NavLink>

      <NavLink to='/orderplacedList' className="sidebar-item">
        <img src={order_list_icon} alt="Order List" />
        <p>OrderPlaced List</p>
      </NavLink>

    </div>
  );
};

export default Sidebar;
