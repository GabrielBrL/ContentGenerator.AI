import { Component, computed, inject, Injectable, signal } from '@angular/core';
import { ContentIdea } from '../../models/pipeline';
import { PipelineService } from '../../services/pipeline.service';
import { CommonModule } from '@angular/common';

const PLATFORM_ICONS: Record<string, string> = {
  'LinkedIn': 'in', 'Technical Blog': 'bl',
  'Twitter/X': '✕', 'YouTube': '▶', 'Newsletter': '✉',
};

@Component({
  selector: 'app-post-output',
  imports: [CommonModule],
  templateUrl: './post-output.component.html',
  styleUrls: ['./post-output.component.css']
})

@Injectable({providedIn: 'root'})
export class PostOutputComponent {
  svc = inject(PipelineService);
  tab = signal<'post' | 'brief'>('post');
  copied = signal(false);

  result = this.svc.pipelineResult;

  postText = computed(() => {
    const raw = this.result() ?? '';
    return raw.replace(/\\n/g, '\n');
  });

  platformIcon = computed(() =>
    // PLATFORM_ICONS[this.result()?.topic?.platform ?? ''] ?? '◆'
    '◆'
  );

  metaFields(idea: ContentIdea) {
    return [
      { label: 'Title', value: idea.title },
      { label: 'Content Goal', value: idea.content_goal },
      { label: 'Target Audience', value: idea.target_audience },
      { label: 'Tone', value: idea.tone },
      { label: 'Estimated Length', value: idea.estimated_length },
      { label: 'Language', value: idea.language },
    ];
  }

  listFields(idea: ContentIdea) {
    return [
      { label: 'Outline', items: idea.outline ?? [] },
      { label: 'Key Points', items: idea.key_points ?? [] },
      { label: 'Suggested Visuals', items: idea.suggested_visuals ?? [] },
    ];
  }

  copy() {
    navigator.clipboard.writeText(this.postText());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  pickAnother() {
    this.svc.selectedTopic.set(null);
    this.svc.pipelineResult.set(null);
    this.svc.goTo('pick-topic');
  }
}
