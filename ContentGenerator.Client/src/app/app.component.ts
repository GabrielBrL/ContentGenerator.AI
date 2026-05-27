import { Component, inject, Injectable } from '@angular/core';
import { PipelineService } from './services/pipeline.service';
import { PostOutputComponent } from './components/post-output/post-output.component';
import { PickTopicComponent } from './components/pick-topic/pick-topic.component';
import { ConfigureComponent } from './components/configure/configure.component';
import { HeaderComponent } from './shell/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [HeaderComponent, ConfigureComponent, PickTopicComponent, PostOutputComponent]
})

@Injectable({providedIn: 'root'})
export class AppComponent {
  svc = inject(PipelineService);
}
