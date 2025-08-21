import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const UpdateProduct = () => {
  const { id } = useParams(); // get product ID from route
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: '',
    price: '',
    description: ''
  });

  useEffect(() => {
    // Fetch product details
    axios.get(`/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error('Error fetching product', err));
  }, [id]);

  const handleChange = e => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    axios.put(`/api/products/${id}`, product)
      .then(() => {
        alert('Product updated successfully!');
        navigate('/products'); // go back to product list
      })
      .catch(err => {
        console.error('Error updating product', err);
        alert('Failed to update product.');
      });
  };

  return (
    <div>
      <h2>Update Product</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
          />
        </label>
        <br />
          
        <label>
          Price:
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
          />
        </label>
        <br />

        <label>
          Description:
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            required
          />
        </label>
        <br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateProduct;