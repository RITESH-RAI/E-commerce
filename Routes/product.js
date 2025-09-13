import expres from 'express'
import { addProduct, deleteProductById, getProductById, getProducts, updateProductById } from '../controllers/product.js';


const router= expres.Router();

//add product
router.post('/add',addProduct)


//get prducts

router.get('/all',getProducts)

//get product by id 

router.get('/:id',getProductById)


//update product by id

router.put('/:id',updateProductById)


// delete product by Id
router.delete('/:id',deleteProductById)

export default router