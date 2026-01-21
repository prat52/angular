import { Component, signal, Signal } from '@angular/core';
import { GrettingComponent } from '../components/gretting/gretting.component';
import { CounterComponent } from '../components/counter/counter.component';

@Component({
  selector: 'app-home',
  standalone:true,
  imports : [GrettingComponent,CounterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  message = signal('Hello from home');
  keyhandler(event : KeyboardEvent){
    console.log(`user typed ${event.key}`);
  }
}

