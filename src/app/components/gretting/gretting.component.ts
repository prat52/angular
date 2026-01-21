import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-gretting',
  standalone: true,
  templateUrl: './gretting.component.html',
  styleUrls: ['./gretting.component.scss']
})
export class GrettingComponent {
  @Input() message: String = "";
}
