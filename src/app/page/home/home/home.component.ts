import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {Store} from '@ngrx/store';
import {Observable, Subscription} from 'rxjs';
import {productstate} from '../../../ngrx/state/product.state';
import {ProductModel, productModel} from '../../../models/product.model';



@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  productList$!:Observable<productModel[]>;
  name=new FormControl('')
  subscriptions: Subscription[] = [];
productData: ProductModel[]=[];
constructor(
private store:Store<{product: ProductSate}>
){this.productList$ = this .store.select('product','productList');
  }
  ngOnDestroy() {
  this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }
  ngOnInit() {
  this.subscriptions.push
    this.productList$.subscribe((data: productModel[]) => {
        this.productData = this.productList;
        console.log(this.productData);
      }

    )
  }
}
