import { Directive, Input, ElementRef, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightCompletedTodo]',
  standalone: true
})
export class HighlightCompletedTodoDirective implements OnChanges {

  @Input() isCompleted = false;

  constructor(private el: ElementRef<HTMLElement>) {}//access to dom element

  ngOnChanges(changes: SimpleChanges): void {
    if (this.isCompleted) {
      this.el.nativeElement.style.textDecoration = 'line-through';
      this.el.nativeElement.style.backgroundColor = 'pink';
      this.el.nativeElement.style.color = 'red';
    } else {
      this.el.nativeElement.style.textDecoration = 'none';
      this.el.nativeElement.style.backgroundColor = '';
      this.el.nativeElement.style.color = '#000';
    }
  }
}
