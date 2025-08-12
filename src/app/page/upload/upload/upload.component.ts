import { Component } from '@angular/core';
import {MatFormField, MatHint, MatInput, MatLabel, MatSuffix} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatIconModule} from '@angular/material/icon';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {productModel} from '../../../models/product.model';
import {Store} from '@ngrx/store';
import * as productAction from '../../../ngrx/actions/product.actions';
@Component({
  selector: 'app-upload',
  imports: [
    MatFormField,
    MatInput,
    MatSuffix,
    MatFormFieldModule,
    MatLabel,
    MatIconModule,
    MatHint,
    ReactiveFormsModule
  ],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.css'
})
export class UploadComponent {
product!: productModel
  constructor(
    private store: Store<{
      product: productSate
    }>,
  ) {
  }
  productForm = new FormGroup({
    id: new FormControl(''),
    name: new FormControl(''),
    price: new FormControl(0),
    description: new FormControl(''),
    imageUrl: new FormControl(''),
  })
  submit(){
  if (this.productfrom.valid) {
   let forData: productModel = {
      id: this.productForm.value.id || '',
      name: this.productForm.value.name || '',
      price: this.productForm.value.price || 0,
      description: this.productForm.value.description || '',
      imageUrl: this.productForm.value.imageUrl || ''
    };
    console.log(forData);
  this.store.dispatch(productAction.addProduct({product: forData}));
  }else {
  console.error('Form is invalid');}
  }
}

function emptyForm() {

}

emptyForm(){
  this.productForm.reset();
  this.product = {
    id: '',
    name: '',
    price: 0,
    description: '',
    imageUrl: ''
  };
  console.log('Form has been reset');
}
