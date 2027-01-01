import { Injectable } from "@angular/core";
import { saveAs } from "file-saver";

@Injectable()
export class FileManagementService {
  readFile(file: File): Promise<string> {
    return file.text();
  }

  saveFile(content: string) {
    saveAs(new Blob([content], {type: 'application/xml'}), "feed.xml");
  }
}
