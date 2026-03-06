import Product from "./Product.jsx";

function ProductTab() {
  let options = ["hi-tech", "durable", "fast"];
  // let options2 = { a: "hi-tech", b: "durable", c: "fast"};
    return (
      <>
        <Product title = "Phone" price = {30000} features={options}  />
        {/* <Product title = "Laptop" price = {50000} />
        <Product title = "Pen" price = {10} /> */}
      </>
    );
}

export default ProductTab; 
