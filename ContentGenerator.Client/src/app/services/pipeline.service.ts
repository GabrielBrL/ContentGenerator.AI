import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  GenerateRequest, GenerateResponse,
  PipelineRequest, PipelineResponse,
  OllamaStatus, TopicItem, AppStep
} from '../models/pipeline';

@Injectable({ providedIn: 'root' })
export class PipelineService {
  private readonly api = 'http://localhost:5267/api/Ollama';

  // ── App State (signals) ───────────────────────────────────────────────────
  step          = signal<AppStep>('configure');
  topics        = signal<TopicItem[]>([]);
  selectedTopic = signal<TopicItem | null>(null);
  pipelineResult = signal<PipelineResponse | null>(null);
  ollamaStatus  = signal<OllamaStatus | null>(null);

  constructor(private http: HttpClient) {
    this.checkHealth().subscribe(s => this.ollamaStatus.set(s));
  }

  checkHealth(): Observable<OllamaStatus> {
    return this.http.get<OllamaStatus>(`${this.api}/health`);
  }

  generate(req: GenerateRequest): Observable<GenerateResponse> {
    return this.http.post<GenerateResponse>(`${this.api}/topic`, req);
  }

  pipeline(req: PipelineRequest): Observable<PipelineResponse> {
    return this.http.post<PipelineResponse>(`${this.api}/generate-post`, req);
  }

  goTo(step: AppStep): void {
    this.step.set(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  reset(): void {
    this.topics.set([]);
    this.selectedTopic.set(null);
    this.pipelineResult.set(null);
    this.goTo('configure');
  }
}