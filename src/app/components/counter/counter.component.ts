import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone : true,
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.scss']
})
export class CounterComponent {
  counterValue = signal(0);
  increment(){
    this.counterValue.update((val)=>val+1);
  }

  decrement(){
    this.counterValue.update((val)=>val-1);
  }

  reset(){
    this.counterValue.set(0);
  }
  

}
