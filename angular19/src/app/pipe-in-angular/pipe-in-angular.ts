import { Component } from '@angular/core';
import { CurrencyConvertorPipe } from '../pipe/currency-convertor-pipe';

@Component({
  imports: [CurrencyConvertorPipe],
  selector: 'app-pipe-in-angular',
  styleUrl: './pipe-in-angular.scss',
  templateUrl: './pipe-in-angular.html',
})
export class PipeInAngular {
  amount = 10;
}
