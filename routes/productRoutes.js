const express = require('express');
const router = express.Router();


const productctrl = require('../controllers/productController'); 


router.get('/', productctrl.getproduct);                  
router.get('/add', productctrl.insertproduct);            
router.post('/add', productctrl.createproduct);           
router.get('/edit/:userid', productctrl.editproduct);     
router.post('/edit/:userid', productctrl.updateproduct);  
router.get('/delete/:userid', productctrl.deleteproduct); 

module.exports = router;