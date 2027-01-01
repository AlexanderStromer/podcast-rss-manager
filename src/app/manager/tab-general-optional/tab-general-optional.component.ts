import { Component, inject } from "@angular/core";
import { CategoryService } from "../../services";
import { Podcast } from "podcast-feed-serializer";
import { MatBottomSheet } from "@angular/material/bottom-sheet";
import { TitleDisplayHelpSheet, SubCategoryHelpSheet, TypeHelpSheet, CopyrightHelpSheet, NewFeedUrlHelpSheet, BlockHelpSheet, CompleteHelpSheet, HelpSheet } from "../help";
import { ManagerService } from "../services";
import { ComponentType } from "@angular/cdk/portal";
import { FormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";

@Component({
    selector: "app-manager-tab-general-optional",
    templateUrl: "tab-general-optional.component.html",
    styleUrls: ["../design-common.scss"],
    imports: [FormsModule, MatInputModule, MatCheckboxModule, MatSelectModule, MatIconModule]
})
export class ManagerTabGeneralOptionalComponent {
  get podcast(): Podcast {
    return this.managerService.currentPodcast();
  }

  private readonly _bottomSheet = inject(MatBottomSheet);
  private readonly categoryService = inject(CategoryService);
  private readonly managerService = inject(ManagerService);

  showHelp(name: string): void {
    this._bottomSheet.open(this.getSheet(name));
  }

  getSheet(name: string): ComponentType<HelpSheet> {
    switch (name) {
      case "titleDisplay":
        return TitleDisplayHelpSheet;
      case "subCategory":
        return SubCategoryHelpSheet;
      case "type":
        return TypeHelpSheet;
      case "copyright":
        return CopyrightHelpSheet;
      case "newFeedUrl":
        return NewFeedUrlHelpSheet;
      case "block":
        return BlockHelpSheet;
      case "complete":
        return CompleteHelpSheet;
      default:
        throw new Error(`Unknown help sheet name: ${name}`);
    }
  }

  get subCategories(): string[] {
    const category = this.podcast.category;
    return category ? this.categoryService.getSubCategories(category) : [];
  }
}
