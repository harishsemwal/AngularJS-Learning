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
import { ToDoListProject } from './to-do-list-project/to-do-list-project';
import { DynamicStyling } from './dynamic-styling/dynamic-styling';
import { Directives } from './directives/directives';
import { Routing } from './routing/routing';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Pagenotfound } from './pagenotfound/pagenotfound';

@Component({
  selector: 'app-root',
  imports: [Pagenotfound],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {
  
}
