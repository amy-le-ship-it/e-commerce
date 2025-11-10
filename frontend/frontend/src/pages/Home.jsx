import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import axios from 'axios'
import { useSelector} from 'react-redux'
import { useNavigate } from "react-router-dom";
import AddModal from "../components/AddModal";
import EditModal from "../components/EditModal";
import Delete from "../components/delete";
import toast from "react-hot-toast";

export default function Home() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])

  const  [refresh,  setRefresh] = useState(false)

  const [productId, setProductId] = useState('')

  const [show, setShow] = useState(false)

  const [deleteId, setDeletedId] = useState('')

  console.log('productId', productId)
  const {Auth} = useSelector((state)=>state.auth)

  const GetProducts = async() => {
    try {
      const response = await axios.get(`http://localhost:8000/product/getProducts/${Auth._id}`)
      const data = response.data
      setProducts(data.products)
    } catch (error){
      console.log(error)
    }
  }

  const closeModal=()=> {
    document.getElementById('addProductModal').close();
  }

  const handleEdititem = (item) => {
    setProductId(item)
    document.getElementById('editmodal').showModal();
  }

  const closeEditModal=()=> {
    document.getElementById('editmodal').close();
  }

  const handleDelete = async (id) => {
    setDeletedId(id)
    setShow(true)
  }

  const handledeleteapi = async () => {
    try {
      const response= await axios.delete(`http://localhost:8000/product/delete/${deleteId}`)
      const data = response.data
      console.log('delete', data)
      if (response.status === 200){
        toast.success(data.message, {
          style: {
            zIndex: 999,
          },
        });
        setShow(false)


        setRefresh((prev => !prev))
      }
      console.log(data)
    } catch (error){
      console.log(error)
    }
  }

  useEffect(() => {
    if (!Auth){
      navigate('/login')
    }
  }, [Auth])
  // run side effects
  useEffect(() => {
    if (Auth?._id){
      GetProducts();
    }
  }, [refresh])
  return (
    <>
      <Navbar />
      <AddModal closeModal={closeModal} setRefresh={setRefresh}/>
      <EditModal item={productId} closeModal={closeEditModal} setRefresh={setRefresh}/>
      <Delete setShow={setShow} show={show} handleDelete={handledeleteapi}/>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">
            Welcome to Our Card Collection
          </h1>
          <p className="text-gray-800">Explore the different options below</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.length===0 ? (
            <h1 className="text-center font-bold text-xl text-gray-800">No Product Found</h1>
          ):""}


          {products && products.map((item) => {
            return <Card key={item._id} product={item} handleEdit={() => handleEdititem(item)}
            handleDelete={() => handleDelete(item._id)}/>
          })}

        </div>
      </div>
    </>
  );
}
