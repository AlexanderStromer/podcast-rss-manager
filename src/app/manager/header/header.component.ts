import { Component, ViewChild, ElementRef, inject } from "@angular/core";
import { FileManagementService } from "../../services";
import { FeedSerializer } from "podcast-feed-serializer";
import { ManagerService } from "../services";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatIconModule } from "@angular/material/icon";

@Component({
    selector: "app-manager-header",
    templateUrl: "header.component.html",
    styleUrls: ["header.component.scss"],
    imports: [MatToolbarModule, MatTooltipModule, MatIconModule]
})
export class ManagerHeaderComponent {
  @ViewChild("file") file!: ElementRef;

  private readonly fileManagementService = inject(FileManagementService);
  private readonly managerService = inject(ManagerService);
  private readonly snackBar = inject(MatSnackBar);

  uploadFile_click() {
    this.file.nativeElement.click();
  }

  downloadFile_click() {
    const podcast = this.managerService.currentPodcast();
    if (new FeedSerializer().isValidForSave(podcast)) {
      podcast.sortEpisodesDescending();
      this.fileManagementService.saveFile(
        new FeedSerializer().saveFeed(podcast)
      );
    } else {
      this.snackBar.open("A valid podcast requires all fields in the General tab and at least 1 episode.", 'Close');
    }
  }

  uploadFile_change() {
    if (this.file.nativeElement.files && this.file.nativeElement.files[0]) {
      this.fileManagementService
        .readFile(this.file.nativeElement.files[0])
        .then(x =>
          new FeedSerializer()
            .loadFeed(x)
            .then(y => {
              y.sortEpisodesDescending();
              this.managerService.currentPodcast.set(y);
            })
        );
    }
  }

  project_link() {
    window.open('https://github.com/AlexanderStromer/podcast-rss-manager', '_blank');
  }
}
