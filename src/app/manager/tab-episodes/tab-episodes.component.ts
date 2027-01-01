import { ChangeDetectorRef, Component, inject } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Podcast, PodcastEpisode } from "podcast-feed-serializer";
import { ManagerService } from "../services";
import { ManagerEpisodeDetailsDialogComponent } from "../manager-episode-details-dialog/manager-episode-details-dialog.component";
import { UUID } from 'angular2-uuid';
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatListModule } from "@angular/material/list";
import { DatePipe } from "@angular/common";

@Component({
    selector: "app-manager-tab-episodes",
    templateUrl: "tab-episodes.component.html",
    styleUrls: ["tab-episodes.component.scss", "../design-common.scss"],
    imports: [MatButtonModule, MatIconModule, MatListModule, DatePipe]
})
export class ManagerTabEpisodesComponent {
  get podcast(): Podcast {
    return this.managerService.currentPodcast();
  }

  private readonly managerService = inject(ManagerService);
  public readonly dialog = inject(MatDialog);

  private readonly changeDetector = inject(ChangeDetectorRef);

  openDialog(episode = new PodcastEpisode()): void {
    this.dialog.open<ManagerEpisodeDetailsDialogComponent, PodcastEpisode, PodcastEpisode>(
      ManagerEpisodeDetailsDialogComponent, { data: episode }
    ).afterClosed().subscribe(x => {
      if (x) {
        if (this.podcast.episodes.indexOf(episode) >= 0) {
          this.podcast.episodes[this.podcast.episodes.indexOf(episode)] = x;
        } else {
          x.fileType = 'audio/mpeg';
          x.guid = UUID.UUID().toUpperCase();
          this.podcast.episodes.push(x);
        }
        this.podcast.sortEpisodesDescending();
        this.changeDetector.markForCheck();
      }
    });
  }

  remove(episode: PodcastEpisode) {
    this.podcast.episodes.splice(this.podcast.episodes.indexOf(episode), 1);
  }
}
