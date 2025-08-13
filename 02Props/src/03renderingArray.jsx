import "./Product.css";


function Product({title,price=1,features,features2}){
    let list=features.map((feature)=> <li>{feature}</li>);
    return(
        <div className="Product">
            <h3>{title}</h3>
            <h5>Price : {price}</h5>
            <p>{list}</p>
            {/* <p>{features2.a}</p> */}
        </div>
    );
}

function ProductTab(){
    let options=["hi-tech", "durable", "fast"];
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