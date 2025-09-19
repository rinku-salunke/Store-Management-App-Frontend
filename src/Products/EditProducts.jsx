import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";

function EditProducts() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, setValue, handleSubmit } = useForm();

  const API_URL = import.meta.env.VITE_API_URL;

  // ✅ Fetch product by ID
  const getEditProduct = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/products/${id}`);
      if (res.status === 200) {
        Object.keys(res.data).forEach((prop) => {
          setValue(prop, res.data[prop]);
        });
      }
    } catch (error) {
      alert("❌ Failed to fetch product details");
      console.error(error);
    }
  };

  useEffect(() => {
    getEditProduct();
  }, []);

  // ✅ Update product
  const onUpdateData = async (data) => {
    try {
      const res = await axios.put(`${API_URL}/api/products/${id}`, data);
      if (res.status === 200) {
        alert("✅ Product Updated Successfully");
        navigate("/view");
      }
    } catch (error) {
      alert("❌ Failed to update product");
      console.error(error);
    }
  };

  return (
    <div className="container d-flex justify-content-center">
      <div className="card bg-warning col-12 col-md-8 col-lg-6 mt-3 p-3 shadow">
        <h1 className="text-center fs-4 fs-md-3">Update Products Here</h1>
        <form onSubmit={handleSubmit(onUpdateData)}>
          <div className="mb-2">
            <label className="form-label">Enter Product Name</label>
            <input type="text" className="form-control" {...register("productName")} />
          </div>

          <div className="mb-2">
            <label className="form-label">Enter Product Description</label>
            <input type="text" className="form-control" {...register("description")} />
          </div>

          <div className="mb-2">
            <label className="form-label">Enter Product Category</label>
            <input type="text" className="form-control" {...register("category")} />
          </div>

          <div className="row">
            <div className="col-12 col-md-6 mb-2">
              <label className="form-label">Enter Product Price</label>
              <input type="number" className="form-control" {...register("price")} />
            </div>

            <div className="col-12 col-md-6 mb-2">
              <label className="form-label">Enter Product Stock</label>
              <input type="number" className="form-control" {...register("quantity")} />
            </div>
          </div>

          <div className="mb-2">
            <label className="form-label">Enter Supplier Name</label>
            <input type="text" className="form-control" {...register("supplier")} />
          </div>

          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" {...register("inStock")} />
            <label className="form-check-label ms-2">Is Product Available?</label>
          </div>

          <button className="w-100 btn btn-dark">Update</button>
        </form>
      </div>
    </div>
  );
}

export default EditProducts;
