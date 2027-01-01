import { Component, inject } from "@angular/core";
import { MatBottomSheet } from "@angular/material/bottom-sheet";
import { TitleHelpSheet, DescriptionHelpSheet, AuthorHelpSheet, WebsiteHelpSheet, EmailHelpSheet, LanguageHelpSheet, ExplicitHelpSheet, ImageUrlHelpSheet, CategoryHelpSheet, HelpSheet } from "../help";
import { LanguageService, Language, CategoryService } from "../../services";
import { Podcast } from "podcast-feed-serializer";
import { ManagerService } from "../services";
import { ComponentType } from "@angular/cdk/portal";
import { FormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";

@Component({
    selector: "app-manager-tab-general",
    templateUrl: "tab-general.component.html",
    styleUrls: ["../design-common.scss"],
    imports: [FormsModule, MatInputModule, MatCheckboxModule, MatSelectModule, MatIconModule]
})
export class ManagerTabGeneralComponent {
  get podcast(): Podcast {
    return this.managerService.currentPodcast();
  }

  private readonly _bottomSheet = inject(MatBottomSheet);
  private readonly languageService = inject(LanguageService);
  private readonly categoryService = inject(CategoryService);
  private readonly managerService = inject(ManagerService);

  readonly languages: Language[] = this.languageService.get();
  readonly categories = this.categoryService.getMainCategories();

  showHelp(name: string): void {
    this._bottomSheet.open(this.getSheet(name));
  }

  getSheet(name: string): ComponentType<HelpSheet> {
    switch (name) {
      case "title":
        return TitleHelpSheet;
      case "description":
        return DescriptionHelpSheet;
      case "author":
        return AuthorHelpSheet;
      case "website":
        return WebsiteHelpSheet;
      case "email":
        return EmailHelpSheet;
      case "language":
        return LanguageHelpSheet;
      case "explicit":
        return ExplicitHelpSheet;
      case "imageUrl":
        return ImageUrlHelpSheet;
      case "category":
        return CategoryHelpSheet;
      default:
        throw new Error(`Unknown help sheet name: ${name}`);
    }
  }
}
