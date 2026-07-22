import express from 'express';
import ProductController from '../controller/EventController';
import loadProduct from '../middlewares/loadProduct';
import { checkPermission } from '../middlewares/ckeckPermission';
import RenderController from '../controller/RenderController';
import DocController from '../controller/DocController';
import getAccessFromCheck from '../middlewares/getAccessToken';

const router = express.Router();
const product = new ProductController();
const render = new RenderController();

/* POST product. */
router.post('/api/products', checkPermission('create', 'product'), product.createProduct);

/* PATCH to update product. */
router.patch("/api/product/:id", checkPermission('update', 'product'), loadProduct, product.updateProduct);

/* DELETE to delete product. */
router.delete('/api/product/:id', checkPermission('delete', 'product'), loadProduct, product.deleteProduct);

/* GET Admin panel. */
// 1. First, we check the access token (getAccessFromCheck)
// 2. Then we check the permission to view other users' profiles (this will only allow moderators and admins)
// 3. Don't forget .bind(render) to avoid losing the class context!

router.get('/admin',
getAccessFromCheck,
checkPermission('read', 'user'),
render.getAdminPanel.bind(render)
);

router.get('/admin/:tab',
getAccessFromCheck,
checkPermission('read', 'user'),
render.getAdminPanel.bind(render)
);


const doc = new DocController();

/* DOCS API Routes */
router.post('/api/docs/save', getAccessFromCheck, checkPermission('update', 'product'), doc.saveVolume);
router.post('/api/docs/delete', getAccessFromCheck, checkPermission('delete', 'product'), doc.deleteVolume);

export default router;