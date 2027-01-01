import { Injectable, signal } from "@angular/core";
import { Podcast } from "podcast-feed-serializer";

@Injectable()
export class ManagerService {
  readonly currentPodcast = signal(new Podcast({ language: "en" }));
}
