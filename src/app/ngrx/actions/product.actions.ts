import {createAction, props} from '@ngrx/store';
import {productModel} from '../../models/product.model';
export const getAllProducts = createAction('[Product] GetAllProducts');

export const  addproduct = createAction('[Product] AddProduct', props<{product:productModel}>()
);
