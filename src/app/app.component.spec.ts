import { TestBed } from '@angular/core/testing';
import { Podcast } from 'podcast-feed-serializer';
import { AppComponent } from './app.component';
import { appConfig } from './app.config';
import { ManagerService } from './manager/services';

describe('AppComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: appConfig.providers
    });
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have the project title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance.title).toEqual('podcast-rss-manager');
  });

  it('should render the toolbar title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('mat-toolbar').textContent).toContain('Podcast RSS Manager');
  });

  it('should update the general tab when a feed is loaded', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    TestBed.inject(ManagerService).currentPodcast.set(new Podcast({ title: 'Imported podcast' }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('input[name="title"]').value).toBe('Imported podcast');
  });
});
