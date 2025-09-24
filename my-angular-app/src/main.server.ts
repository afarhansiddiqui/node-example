import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { MyComponent } from '../src/app/my-component.component';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(MyComponent, config, context);

export default bootstrap;
