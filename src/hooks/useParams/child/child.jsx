import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function Child() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();

  const fetchData = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);

      setData(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold text-blue-600">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white shadow-xl rounded-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold mb-4">{data.title}</h1>

        <p className="text-gray-600 mb-2">Category: {data.category}</p>

        <p className="text-lg font-semibold text-green-600 mb-4">
          ₹{data.price}
        </p>

        <p className="text-gray-700 mb-6">{data.description}</p>

        <Link
          to="/"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Back
        </Link>
      </div>
    </div>
  );
}
