import "./Product.css";

// function Product({title,price=1}){
//     let styles={backgroundColor:"yellow"};
//     return(
//             <div className="Product" style={styles}>
//                 <h3>{title}</h3>
//                 <h5>Price : {price}</h5>
//                 { price>30000 && <p>"Discount of 5%"</p> }
//             </div>
//    );
// }
// or
function Product({title,price=1}){
    let styles={backgroundColor: price>30000 ? "yellow":""};
    return(
            <div className="Product" style={styles}>
                <h3>{title}</h3>
                <h5>Price : {price}</h5>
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