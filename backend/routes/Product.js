import express from 'express'
import { DeleteProduct, GetProduct, ProductCreate, UpdateProduct } from '../controllers/Product.js'

const ProductRoutes = express.Router()

ProductRoutes.post('/create/:userId', ProductCreate)
ProductRoutes.put('/update/:id', UpdateProduct)
ProductRoutes.delete('/delete/:id', DeleteProduct)
ProductRoutes.get('/getProducts/:id', GetProduct)

export default ProductRoutes