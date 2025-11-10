import React from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function Card({ product, handleDelete, handleEdit }) {
    console.log("Image URL:", product.Image_url);

  return (
    <div className="card bg-base-100 w-96 shadow-xl">
      <figure>
        <img
          src={product.Image_url}
          alt={product.title}
          className="w-full h-64 object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{product.title}</h2>
        <p className="mb-4">{product.desc}</p>
        <div className="card-actions justify-end items-center">
          <div className="flex space-x-2">
            <button className="btn btn-outline btn-primary btn-sm flex items-center space-x-1 text-sm" onClick={handleEdit}>
              <FaEdit /> <span>Edit</span>
            </button>
            <button className="btn btn-outline btn-error btn-sm flex items-center space-x-1 text-sm" onClick={handleDelete}>
              <MdDelete /> <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
