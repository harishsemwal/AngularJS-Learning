import { Component, signal } from '@angular/core';
import { Events } from './events/events';
import { InputFieldValue } from './input-field-value/input-field-value';
import { StyleOptions } from './style-options/style-options';
import { Conditions } from './conditions/conditions';
import { Loops } from './loops/loops';
import { Signals } from './signals/signals';
import { SignalsDatatype } from './signals-datatype/signals-datatype';
import { ComputedSignals } from './computed-signals/computed-signals';
import { Effect } from './effect/effect';
import { ContextualVariable } from './contextual-variable/contextual-variable';
import { TwoWayBinding } from './two-way-binding/two-way-binding';

@Component({
  selector: 'app-root',
  imports: [TwoWayBinding],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {
  
}
