import { Component } from '@angular/core';
import { ManagerHeaderComponent, ManagerTabComponent } from "./manager";

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [ManagerHeaderComponent, ManagerTabComponent]
})
export class AppComponent {
  title = 'podcast-rss-manager';
}
