import { Component, inject } from "@angular/core";
import { MatBottomSheet } from "@angular/material/bottom-sheet";
import {
  HelpSheet, EpisodeTitleHelpSheet, EpisodeEpisodeUrlHelpSheet, EpisodeLengthHelpSheet, EpisodeDurationHelpSheet,
  EpisodePublicationDateHelpSheet, EpisodeDescriptionHelpSheet, EpisodeEpisodeSiteUrlHelpSheet,
  EpisodeImageUrlHelpSheet, EpisodeExplicitHelpSheet, EpisodeTitleDisplayHelpSheet,
  EpisodeEpisodeHelpSheet, EpisodeSeasonHelpSheet, EpisodeEpisodeTypeHelpSheet, EpisodeBlockHelpSheet
} from "../help";
import { PodcastEpisode } from "podcast-feed-serializer";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { ComponentType } from "@angular/cdk/portal";
import { FormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
    selector: "app-manager-episode-details-dialog",
    templateUrl: "manager-episode-details-dialog.component.html",
    styleUrls: ["manager-episode-details-dialog.component.scss", "../design-common.scss"],
    imports: [FormsModule, MatInputModule, MatCheckboxModule, MatSelectModule, MatIconModule, MatButtonModule, MatDatepickerModule]
})
export class ManagerEpisodeDetailsDialogComponent {
  readonly podcastEpisode = new PodcastEpisode(inject<PodcastEpisode>(MAT_DIALOG_DATA));
  showAllFields = false;

  private readonly _bottomSheet = inject(MatBottomSheet);
  public readonly dialogRef = inject(MatDialogRef<ManagerEpisodeDetailsDialogComponent>);

  showHelp(name: string): void {
    this._bottomSheet.open(this.getSheet(name));
  }

  getSheet(name: string): ComponentType<HelpSheet> {
    switch (name) {
      case "title":
        return EpisodeTitleHelpSheet;
      case "episodeUrl":
        return EpisodeEpisodeUrlHelpSheet;
      case "length":
        return EpisodeLengthHelpSheet;
      case "duration":
        return EpisodeDurationHelpSheet;
      case "publicationDate":
        return EpisodePublicationDateHelpSheet;
      case "description":
        return EpisodeDescriptionHelpSheet;
      case "episodeSiteUrl":
        return EpisodeEpisodeSiteUrlHelpSheet;
      case "imageUrl":
        return EpisodeImageUrlHelpSheet;
      case "explicit":
        return EpisodeExplicitHelpSheet;
      case "titleDisplay":
        return EpisodeTitleDisplayHelpSheet;
      case "episode":
        return EpisodeEpisodeHelpSheet;
      case "season":
        return EpisodeSeasonHelpSheet;
      case "episodeType":
        return EpisodeEpisodeTypeHelpSheet;
      case "block":
        return EpisodeBlockHelpSheet;
      default:
        throw new Error(`Unknown help sheet name: ${name}`);
    }
  }

  cancel() {
    this.dialogRef.close();
  }

  ok() {
    this.dialogRef.close(this.podcastEpisode);
  }
}
