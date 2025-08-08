import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { Footer, Navbar } from '../components';

export const ProductListing = () => {
  const [product, setProduct] = useState([]);
  console.log(product);
  const [loading, setLoading] = useState(true);
  let componentMounted = true;
  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      const response = await fetch('https://fakestoreapi.com/products/');
      if (componentMounted) {
        setProduct(await response.clone().json());
        //   setData(await response.clone().json());
        setLoading(false);
      }

      return () => {
        componentMounted = false;
      };
    };

    getProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-gray-600">Loading product...</p>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      {loading ? (
        <div className="min-h-screen d-flex justify-content-center align-items-center">
          <p>Loading products...</p>
        </div>
      ) : (
        <div className="container my-3 py-3">
          <div className="row g-4 justify-content-center">
            {product.map(data => (
              <div key={data.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <ProductCard
                  data={data}
                  image={data.image}
                  name={data.title}
                  price={data.price}
                  variants={['Default']}
                  inStock={true}
                />
              </div>
            ))}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};
