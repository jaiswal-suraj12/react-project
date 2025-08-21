import React from "react";

const products = [
  { name: "Chana Dal Premium 2Kg", price: 169  },
  { name: "Moong Dal Premium 2Kg", price: 225 },
  { name: "Amul Desi Ghee 1L", price: 475 },
  { name: "Saffola Aura Virgin Blended Oil 500ml", price: 552 },
  { name: "Aashirvaad Atta with Multigrains 5Kg", price: 239 },
];

const styles = {
  body: { fontFamily: "Arial, sans-serif", padding: 20, background: "#fafafa" },
  container: { maxWidth: 600, margin: "auto" },
  item: { border: "1px solid #ccc", padding: 10, marginBottom: 10, borderRadius: 6, background: "#fff" },
  name: { fontWeight: "bold", fontSize: "1.2em"   },
  price: { color: "green" }
};


function AddProduct(props) {
  return (
    
    <div style={styles.body}>
      <h2>D Mart Product</h2>

  <div className="card" style={{ width: "18rem" }}>
  <img src="OIP.jpeg" className="card-img-top" alt=" chana dal" />
  <img src="spice (2).jpg" className="card-img-top" alt=" spice" />

  <div className="card-body">
    <h5 className="card-title">Chana Dal Premium " </h5>
    <p className="card-text">
      Weight:2Kg, price: 169
    </p>
    <a href="" className="btn btn-primary">
      BuyNow
    </a>
  </div>
  
</div>
 <img src="fruits1.jpg" className="card-img-top" alt=" chana dal" />



      <div style={styles.container}>
        {products.map((product, i) => (
          <div key={i} style={styles.item}>
            <div style={styles.name}>{product.name}</div>
            <div style={styles.price}>₹ {product.price}</div>
          </div>
        ))}
      </div>
    </div>



    
  );
}

export default AddProduct;