import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDisableAfterClick]',
  standalone: true
})
export class DisableAfterClickDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('click') onClick() {
    // Disable the button
    this.renderer.setAttribute(this.el.nativeElement, 'disabled', 'true');

    // Change the button text to 'Processing...'
    const originalText = this.el.nativeElement.innerText;
    this.renderer.setProperty(this.el.nativeElement, 'innerText', 'Processing...');

    // Re-enable the button after 3 seconds
    setTimeout(() => {
      this.renderer.removeAttribute(this.el.nativeElement, 'disabled');
      this.renderer.setProperty(this.el.nativeElement, 'innerText', originalText);
    }, 3000);
  }
}