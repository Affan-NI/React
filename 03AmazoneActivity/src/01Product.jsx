import "./01Product.css";
import Price from "./03Price";
function Product({ title, idx }) {
  let oldPrice = ["12,497", "11,456", "1,200", "2,379"];
  let newPrice = ["5,000", "3,000", "1,100", "456"];
  let description = [
    ["8,000 DPI","5 Programable buttons"],
    ["intuitive surface","designed for iPad Pro"],
    ["designed for iPad","intuitive surface"],
    ["wireless","optical orintation"]
  ];
  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
    </div>
  );
}

export default Product;
