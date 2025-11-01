import items from "../data/items";
import Products from "./Products";

const ProductList = () => {
  return (
    <div className="container">
      <div>
        {items.map((ele) => (
          <Products {...ele} key={ele.id}>
            {ele.description}
          </Products>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
