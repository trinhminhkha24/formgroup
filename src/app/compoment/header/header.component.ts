import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Observable, Subscription} from 'rxjs';
import {CounterService} from '../../services/counter.service';
import {decrement, increment, reset} from '../../ngrx/actions/counter.actions';
import {AsyncPipe} from '@angular/common';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
@Component({
  selector: 'app-header',
  imports: [
    AsyncPipe,
    MatToolbar,
  MatIconModule,

  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit, OnDestroy {
  count$!: Observable<number>
  countTnCount: number = 0
  subscriptions: Subscription[] = []
  private router: any;
  private CounterAction: any;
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
      console.log('Count vaule:',count);

    }))
  }


  increment() {
    this.store.dispatch(this.CounterAction.increment())
  }

  decrement() {
    this.store.dispatch(this.CounterAction.decrement())
  }

  reset() {
    this.store.dispatch(reset())
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }
navigateToHome() {
    this.router.navigate(['/home']).then();
}
navigateToUpload(){
    this.router.navigate(['/upload']).then();

}
}
