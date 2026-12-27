# Angular Learning

My notes and practice examples from learning Angular.

## Table of Contents

1. [Getting Started](#1-getting-started)
2. [Components](#2-components)
3. [Events and User Input](#3-events-and-user-input)
4. [Styling](#4-styling)
5. [Control Flow](#5-control-flow)
6. [Signals](#6-signals)
7. [Data Binding and Projects](#7-data-binding-and-projects)
8. [Directives and Pipes](#8-directives-and-pipes)
9. [Routing](#9-routing)
10. [Forms](#10-forms)
11. [Component Communication and Lifecycle](#11-component-communication-and-lifecycle)
12. [Services and API Integration](#12-services-and-api-integration)
13. [Advanced Configuration](#13-advanced-configuration)

---

## 1. Getting Started

- Explanation of each file in an Angular project
- Interpolation: `{{ }}`
- Angular CLI

## 2. Components

- Components in Angular
- Creating a custom component
- Defining data types

## 3. Events and User Input

- Calling a function on button click
- Counter app
- Important events: `input`, `focus`, `blur` and mouse events
- Getting and setting input field values with template reference variables

## 4. Styling

- Component styles
- Global styles
- Internal styles
- Loading multiple SCSS files
- Dynamic styling

## 5. Control Flow

- `if` / `else`
- Show, hide and toggle
- `else if`
- `switch` / `case`
- `for` loops
- `for` loop contextual variables: `$count`, `$index`, `$first`, `$last`, `$odd` and `$even`
- The `@empty` block in a `for` loop

## 6. Signals

A signal is a wrapper around a value that sends a notification when the value changes.

- Writable and computed signals
- Data types with signals: the signal's type and its value's type
- The `set` and `update` methods
- Computed signals: examples and why they matter (they are read-only, so they can't be changed directly)
- Effects

## 7. Data Binding and Projects

- Two-way binding
  - Importing `FormsModule`
  - Applying `ngModel`
  - Two-way binding on input fields
- To-do list project

## 8. Directives and Pipes

### Directives

Directives are classes that add behaviour to elements in your application, giving you more control over the DOM.

- `if` / `else` conditions
- `for` loops
- Adding styles
- `ngIf`, `ngFor`, `ngStyle`, `ngSwitch` and `ngClass`

### Pipes

- Pipes in Angular
- Creating a custom pipe
- Adding parameters to a pipe

## 9. Routing

### Basic Routing

- Creating page components
- Importing and registering the routes file
- Creating links to open pages

### Header and Navigation

- Adding a header with routing
- Adding an active class to links
- Setting the home page as the root route

### 404 Page

- Creating the component
- Adding a wildcard route

### Passing Data Between Pages

- With `routerLink`
- On button click
- With the `Router`

### Dynamic Routing

- Creating the component
- Defining a dynamic route
- Creating dynamic links

## 10. Forms

Common uses include login, sign-up, email subscription and adding or updating data in a database. Angular offers two approaches: reactive forms and template-driven forms.

### Reactive Forms

- Importing and using reactive forms
- Getting, updating and setting default input values

### Form Grouping

- Why use form groups: better organisation, readability, validation and error handling
- Getting, setting and defaulting input values
- Accessing group values

### Reactive Form Validation

- Required, minimum length and email validators
- Creating getters
- Defining validation and error messages

### Template-Driven Forms

These forms are handled mainly in the HTML template.

- Creating a form and input fields
- Getting input field values

### Template-Driven Form Validation

- Required fields
- Minimum and maximum length
- Validation messages
- Disabling the submit button

## 11. Component Communication and Lifecycle

### Passing Data from Parent to Child

- Why data needs to be passed
- Creating a child component
- Passing values from parent to child
- Passing a value from a dropdown
- Passing multiple values

### Reusing Components

- Creating and displaying an array of users
- Creating a user child component
- Passing each user's name to the child

### Lifecycle Methods

- List of lifecycle methods, with examples
- Stages: creation, change detection, rendering and destruction

## 12. Services and API Integration

### Services

Services let you separate data and functions from components so that multiple components can use them.

### Why We Need an API

Front-end code shouldn't talk to a database directly. A backend (for example, one written in Java) sits between them and exposes an API.

### Calling an API

- Creating a service
- Updating the app configuration
- Calling and handling the API

### Mock API with JSON Server

- Creating `db.json`
- Testing with Thunder Client
- `GET`, `POST`, `PUT`, `PATCH` and `DELETE` requests
- Integrating the JSON Server API

### Typing API Results

- What an interface is
- Defining a data type with an interface
- Applying the type to API results

### Working with API Data

- Deleting data: creating the service function
- Populating input fields: why it's needed, making the API call and filling the fields

## 13. Advanced Configuration

### Route Lazy Loading

- Creating routes
- Applying lazy loading
- Testing lazy loading

### Changing the Root Component

Update `index.html` and `main.ts`.

### Using Two SCSS Files in One Component

```ts
styleUrls: ['./app.scss', '../style.scss']
```

---

Thank you! I'm done with Angular now. :)
