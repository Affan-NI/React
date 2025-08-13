import "./Product.css";

// accept string and number in props.
// function Product(props){
//     // console.log(props);
//     return(
//         <div className="Product">
//             <h3>{props.title}</h3>
//             <h5>Product Description</h5>
//         </div>
//     );
// }
// OR
// function Product({title}){ // desturing ki
//     return(
//         <div className="Product">
//             <h3>{title}</h3>
//             <h5>Product Description</h5>
//         </div>
//     );
// }
function Product({title,price=1}){ 
    return(
        <div className="Product">
            <h3>{title}</h3>
            <h5>Price : {price}</h5>
        </div>
    );
}


// passing string and numbers to props.
function ProductTab(){
    return(
        <>
            {/* <Product title="phone" price="30,000" /> */}
            {/* price ko string ki form me nhi number ke form me bhejne ke liye {} me likho  */}
            <Product title="phone" price={30000} />
            <Product title="laptop" price={40000}/>
            <Product title="pen" />
        </>
    );
}

export default ProductTab;