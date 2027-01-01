import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from "@angular/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { MatMomentDateModule } from "@angular/material-moment-adapter";
import { AppRoutingModule } from "./app-routing.module";
import { ManagerService } from "./manager/services";
import { CategoryService, FileManagementService, LanguageService } from "./services";

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    importProvidersFrom(AppRoutingModule, BrowserAnimationsModule, MatMomentDateModule),
    LanguageService,
    CategoryService,
    FileManagementService,
    ManagerService
  ]
};
