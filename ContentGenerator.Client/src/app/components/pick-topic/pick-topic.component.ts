import { Component, inject, Injectable, signal } from '@angular/core';
import { TopicItem } from '../../models/pipeline';
import { PipelineService } from '../../services/pipeline.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pick-topic',  
  imports: [CommonModule],
  templateUrl: './pick-topic.component.html',
  styleUrls: ['./pick-topic.component.css']
})

@Injectable({providedIn: 'root'})
export class PickTopicComponent {
  svc = inject(PipelineService);
  loading = signal(false);
  error = signal('');

  select(topic: TopicItem) {
    this.svc.selectedTopic.set(topic);
  }

  badges(t: TopicItem): string[] {
    return [t.platform, t.level, t.format, ...(t.stacks ?? []).slice(0, 2)].filter(Boolean);
  }

  buildPost() {
    const topic = this.svc.selectedTopic();
    if (!topic) return;
    this.loading.set(true);
    this.error.set('');
    this.svc.pipeline({ topic }).subscribe({
      next: res => {
        this.svc.pipelineResult.set(res);
        this.svc.goTo('post-output');
        this.loading.set(false);
      },
      error: e => {
        this.error.set('Pipeline error: ' + (e.error?.detail ?? e.message));
        this.loading.set(false);
      }
    });
  }
}
