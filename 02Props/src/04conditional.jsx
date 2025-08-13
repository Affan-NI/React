import "./Product.css";

// function Product({title,price=1}){
//     if(price>30000){
//         return(
//             <div className="Product">
//                 <h3>{title}</h3>
//                 <h5>Price : {price}</h5>
//                 <p>Discount of 5%</p>
//             </div>
//         );
//     } else{
//         return(
//             <div className="Product">
//                 <h3>{title}</h3>
//                 <h5>Price : {price}</h5>
//             </div>
//         );
//     }    
// }
// or
// function Product({title,price=1}){
//     let isDiscount=price>30000 ? "Discount of 5%" : "";
//     return(
//             <div className="Product">
//                 <h3>{title}</h3>
//                 <h5>Price : {price}</h5>
//                 <p>{isDiscount}</p>
//             </div>
//    );
// }
// or
function Product({title,price=1}){
    return(
            <div className="Product">
                <h3>{title}</h3>
                <h5>Price : {price}</h5>
                {/* <p>{price>30000 ? "Discount of 5%" : ""}</p>    if yeh likhte haito empty p genrate hoga*/} 
                {/* OR */}
                {/* {price>30000 ? <p>"Discount of 5%"</p> : null}  */}
                { price>30000 && <p>"Discount of 5%"</p> }
            </div>
   );
}


function ProductTab(){
    return(
        <>
            <Product title="phone" price={30000} />
            <Product title="laptop" price={40000}/>
            <Product title="pen" />
        </>
    );
}

export default ProductTab;