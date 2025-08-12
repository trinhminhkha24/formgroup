import {productstate} from '../state/product.state';
import {ProductModel} from '../../models/product.model';
import {createReducer, on} from '@ngrx/store';
import {getAllProducts} from '../actions/product.actions';
import * as ProductActions from '../actions/product.actions';
export const initialState: productstate = {
  productsList: <ProductModel[]>[]
}
export const productReducer = createReducer(
  initialState,
  on(ProductActions.getAllProducts,(state, {type})=>{
    console.log(type)
    return{
      productsList: [state.productsList, product]
    }
  })
);
