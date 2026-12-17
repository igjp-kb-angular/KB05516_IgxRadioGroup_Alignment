import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxRadioComponent, IgxRadioGroupDirective, RadioGroupAlignment } from '@infragistics/igniteui-angular/radio';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxButtonDirective, IgxRadioGroupDirective, IgxRadioComponent],
})
export class Home {
  protected readonly alignment = signal<RadioGroupAlignment>(RadioGroupAlignment.horizontal);

  protected onClickVertical(): void {
    this.alignment.set(RadioGroupAlignment.vertical);
  }

  protected onClickHorizontal(): void {
    this.alignment.set(RadioGroupAlignment.horizontal);
  }
}
