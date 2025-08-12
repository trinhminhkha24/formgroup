import {Component, OnDestroy, OnInit} from '@angular/core';
import {CounterService} from '../../services/counter.service';
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {MatButton} from '@angular/material/button';
import {decrement, increment, reset} from '../../ngrx/actions/counter.actions';
import {AsyncPipe} from '@angular/common';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIcon} from '@angular/material/icon';
@Component({
  selector: 'app-count',
  imports: [
    MatButton,
    AsyncPipe,
    MatToolbar,
    MatIcon
  ],
  templateUrl: './count.component.html',
  styleUrl: './count.component.css'
})
export class CountComponent implements OnInit, OnDestroy {
  count$!: Observable<number>
  countTnCount: number = 0
  subscriptions: Subscription[] = []
  constructor(
    public counterService: CounterService,
    private store: Store<{
      count: number
    }>
  ) {
    this.count$ = this.store.select('count')

  }

  ngOnInit() {
    this.subscriptions.push(this.count$.subscribe(count => {
      this.countTnCount = count
      console.log('Count vaule',count);

    }))
  }

  increment() {
    this.store.dispatch(increment())
  }

  decrement() {
    this.store.dispatch(decrement())
  }

  reset() {
    this.store.dispatch(reset())
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
}

}
