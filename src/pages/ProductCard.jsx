import React from 'react';
import { useDispatch } from 'react-redux';
import { addCart } from '../redux/action';
import toast from 'react-hot-toast';

const ProductCard = ({data, image, name, price, variants = [], inStock = true }) => {
  const dispatch = useDispatch();
      const addProduct = product => {
        dispatch(addCart(product));
      };
  return (
    <div
      className="bg-white bg-opacity-25 rounded-3xl shadow-sm shadow-danger-hover hover:shadow-lg overflow-hidden d-flex flex-column"
      style={{ transition: 'box-shadow 0.3s' }}>
      {/* Product Image */}
      <div
        className="position-relative w-100"
        style={{
          height: '16rem',
          overflow: 'hidden',
          borderTopLeftRadius: '1.5rem',
          borderTopRightRadius: '1.5rem',
        }}>
        <img
          src={image}
          alt={name}
          className="w-100 h-100"
          style={{ objectFit: 'cover', transition: 'transform 0.5s ease-in-out' }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          loading="lazy"
        />
        {!inStock && (
          <div
            className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center text-white fw-bold fs-5"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              borderTopLeftRadius: '1.5rem',
              borderTopRightRadius: '1.5rem',
            }}>
            Out of Stock
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4 d-flex flex-column flex-grow-1">
        <h2 className="h5 fw-semibold text-truncate" title={name}>
          {name}
        </h2>
        <p className="text-success fw-bold fs-4 mb-3">${price.toFixed(2)}</p>

        {/* Variants Dropdown */}
        {variants.length > 0 && (
          <select
            className={`form-select form-select-sm mb-3 ${!inStock ? 'disabled' : ''}`}
            aria-label="Product Variants"
            disabled={!inStock}>
            {variants.map((variant, idx) => (
              <option key={idx} value={variant}>
                {variant}
              </option>
            ))}
          </select>
        )}

        {/* Add to Cart Button */}
        <button
          type="button"
          className={`btn mt-auto ${
            inStock ? 'btn-success' : 'btn-secondary disabled'
          } fw-semibold`}
          disabled={!inStock}
          aria-disabled={!inStock}
          onClick={() => {
            toast.success('Added to cart');
            addProduct(data);
          }}>
          {inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
