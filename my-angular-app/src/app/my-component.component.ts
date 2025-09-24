 // my-component.component.ts
    import { Component } from '@angular/core';

    @Component({
      selector: 'app-my-component', // The HTML tag you'll use
      templateUrl: './my-component.component.html', // Path to the HTML template
    })
    export class MyComponent {
      // Component logic and properties
      title = 'My Angular Component';
      message = 'Hello from the component!';
      inputValue: string = 'Initial value'; // Set the initial value here

      greetUser() {
        this.inputValue = "changed"; // Set the initial value here
      }
    }