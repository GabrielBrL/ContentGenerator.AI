import { Component, inject, Injectable, signal } from '@angular/core';
import { PipelineService } from '../../services/pipeline.service';
import { TopicItem } from '../../models/pipeline';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const PRESET_STACKS = [
  'Node.js','React','Vue','Angular','Python','FastAPI','Django',
  '.NET','C#','TypeScript','PostgreSQL','MongoDB','Docker',
  'Kubernetes','AWS','Go','Rust','Next.js','Spring Boot','Java'
];
const PLATFORMS  = ['LinkedIn','Technical Blog','Twitter/X','YouTube','Newsletter'];
const LEVELS     = ['Beginner','Intermediate','Advanced'];
const LANGUAGES  = ['English','Portuguese','Spanish','French','German'];

@Component({
  selector: 'app-configure',  
  imports: [CommonModule, FormsModule],
  templateUrl: './configure.component.html',
  styleUrls: ['./configure.component.css']
})

@Injectable({providedIn: 'root'})
export class ConfigureComponent {
  svc = inject(PipelineService);

  allStacks = [...PRESET_STACKS];
  platforms = PLATFORMS;
  levels = LEVELS;
  languages = LANGUAGES;

  selectedStacks = new Set<string>();
  platform = '';
  level = '';
  language = '';
  topicCount = 1;
  customStack = '';

  loading = signal(false);
  error = signal('');

  toggleStack(s: string) {
    this.selectedStacks.has(s) ? this.selectedStacks.delete(s) : this.selectedStacks.add(s);
    this.selectedStacks = new Set(this.selectedStacks); // trigger change detection
  }

  addCustomStack() {
    const v = this.customStack.trim();
    if (!v) return;
    if (!this.allStacks.includes(v)) this.allStacks.push(v);
    this.selectedStacks.add(v);
    this.selectedStacks = new Set(this.selectedStacks);
    this.customStack = '';
  }

  generate() {
    this.error.set('');
    if (this.selectedStacks.size === 0) return this.error.set('Select at least one technology.');
    if (!this.platform) return this.error.set('Select a platform.');
    if (!this.level) return this.error.set('Select a content level.');
    if (!this.language) return this.error.set('Select a language.');

    this.loading.set(true);
    this.svc.generate({
      stacks: [...this.selectedStacks],
      platform: this.platform,
      level: this.level.toLowerCase(),
      language: this.language,
      quantity: this.topicCount,
    }).subscribe({
      next: res => {
        const topics = Array.isArray(res.topics)
          ? res.topics
          : Array.isArray((res as { topic?: TopicItem[] }).topic)
            ? (res as { topic?: TopicItem[] }).topic!
            : [];

        this.svc.topics.set(topics);
        console.log('Generate response:', this.svc.topics());
        this.svc.goTo('pick-topic');
        this.loading.set(false);
      },
      error: e => {
        this.error.set('Error: ' + (e.error?.detail ?? e.message));
        this.loading.set(false);
      }
    });
  }
}
