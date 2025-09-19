import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

function AddProducts() {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const [message, setMessage] = useState(null);

  // Backend URL from .env (VITE)
  const API_URL = import.meta.env.VITE_API_URL;

  const onSaveData = async (data) => {
    try {
      const res = await axios.post(`${API_URL}/api/products`, data);

      if (res.status === 201 || res.status === 200) {
        setMessage({ type: "success", text: "✅ Product Details Stored Successfully!" });
        reset();
      }
    } catch (error) {
      setMessage({ type: "danger", text: "❌ Something Went Wrong. Please try again." });
      console.error(error);
    }
  };

  return (
    <div className="container d-flex justify-content-center">
      <div className="card bg-light col-12 col-md-8 col-lg-6 mt-3 p-4 shadow">
        <h1 className="text-center fs-4 fs-md-3 mb-3">➕ Add New Product</h1>

        {/* Alert Messages */}
        {message && (
          <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
            {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
          </div>
        )}

        <form onSubmit={handleSubmit(onSaveData)}>
          {/* Product Name */}
          <div className="mb-3">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              className={`form-control ${errors.productName ? "is-invalid" : ""}`}
              {...register("productName", { required: "Product name is required" })}
            />
            {errors.productName && <div className="invalid-feedback">{errors.productName.message}</div>}
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label">Product Description</label>
            <input
              type="text"
              className={`form-control ${errors.description ? "is-invalid" : ""}`}
              {...register("description", { required: "Description is required" })}
            />
            {errors.description && <div className="invalid-feedback">{errors.description.message}</div>}
          </div>

          {/* Category */}
          <div className="mb-3">
            <label className="form-label">Product Category</label>
            <input
              type="text"
              className={`form-control ${errors.category ? "is-invalid" : ""}`}
              {...register("category", { required: "Category is required" })}
            />
            {errors.category && <div className="invalid-feedback">{errors.category.message}</div>}
          </div>

          {/* Price & Stock */}
          <div className="row">
            <div className="col-12 col-md-6 mb-3">
              <label className="form-label">Product Price</label>
              <input
                type="number"
                step="0.01"
                className={`form-control ${errors.price ? "is-invalid" : ""}`}
                {...register("price", {
                  required: "Price is required",
                  min: { value: 1, message: "Price must be greater than 0" },
                })}
              />
              {errors.price && <div className="invalid-feedback">{errors.price.message}</div>}
            </div>

            <div className="col-12 col-md-6 mb-3">
              <label className="form-label">Product Stock</label>
              <input
                type="number"
                className={`form-control ${errors.quantity ? "is-invalid" : ""}`}
                {...register("quantity", {
                  required: "Quantity is required",
                  min: { value: 0, message: "Quantity cannot be negative" },
                })}
              />
              {errors.quantity && <div className="invalid-feedback">{errors.quantity.message}</div>}
            </div>
          </div>

          {/* Supplier */}
          <div className="mb-3">
            <label className="form-label">Supplier Name</label>
            <input
              type="text"
              className={`form-control ${errors.supplier ? "is-invalid" : ""}`}
              {...register("supplier", { required: "Supplier name is required" })}
            />
            {errors.supplier && <div className="invalid-feedback">{errors.supplier.message}</div>}
          </div>

          {/* In Stock */}
          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" {...register("inStock")} />
            <label className="form-check-label ms-2">Is Product Available?</label>
          </div>

          {/* Submit Button */}
          <button className="w-100 btn btn-success" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProducts;
