import { Component } from "@angular/core";
import { MatTabsModule } from "@angular/material/tabs";
import { ManagerTabGeneralComponent } from "../tab-general/tab-general.component";
import { ManagerTabGeneralOptionalComponent } from "../tab-general-optional/tab-general-optional.component";
import { ManagerTabEpisodesComponent } from "../tab-episodes/tab-episodes.component";

@Component({
    selector: "app-manager-tabs",
    templateUrl: "tabs.component.html",
    imports: [MatTabsModule, ManagerTabGeneralComponent, ManagerTabGeneralOptionalComponent, ManagerTabEpisodesComponent]
})
export class ManagerTabComponent {}
