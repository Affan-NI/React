import "./Product.css";

//accept array and obj
function Product({title,price=1,features,features2}){
    // console.log(features);
    console.log(features2);
    return(
        <div className="Product">
            <h3>{title}</h3>
            <h5>Price : {price}</h5>
            <p>{features}</p>
            <p>{features2.a}</p>  
        </div>
    );
}


// passing array and obj into props

// function ProductTab(){
//     let options=["hi-tech","durable","fast"];
//     let options2={a:"hi-tech",b:"durable", c:"fast"};
//     return(
//         <>
//             <Product title="phone" price={30000} features={options} features2={options2}/>
//             {/* <Product title="laptop" price={40000}/> */}
//             {/* <Product title="pen" /> */}
//         </>
//     );
// }
// or
// function ProductTab(){
//     return(
//         <>
//             <Product title="phone" price={30000} features={["hi-tech","durable","fast"]} features2={{a:"hi-tech",b:"durable", c:"fast"}}/>
//             {/* <Product title="laptop" price={40000}/> */}
//             {/* <Product title="pen" /> */}
//         </>
//     );
// }
// or
function ProductTab(){
    let options=[<li>"hi-tech"</li>, <li>"durable"</li>, <li>"fast"</li>];
    let options2={a:"hi-tech",b:"durable", c:"fast"};
    return(
        <>
            <Product title="phone" price={30000} features={options} features2={options2} />
            {/* <Product title="laptop" price={40000}/> */}
            {/* <Product title="pen" /> */}
        </>
    );
}

export default ProductTab;