export interface TopicItem {
  title: string;
  hook: string;
  platform: string;
  stacks: string[];
  format: string;
  level: string;
  language: string;
}

export interface ContentIdea {
  title: string;
  content_angle: string;
  target_audience: string;
  content_goal: string;
  outline: string[];
  key_points: string[];
  cta: string;
  suggested_visuals: string[];
  estimated_length: string;
  tone: string;
  language: string;
}

export interface GenerateRequest {
  stacks: string[];
  platform: string;
  level: string;
  quantity: number;
  language: string;
}

export interface GenerateResponse {
  topics?: TopicItem[];
  topic?: TopicItem[];
}

export interface PipelineRequest {
  topic: TopicItem;
}

export interface PipelineResponse {
  topic: TopicItem;
  idea: ContentIdea;
  post: string;
}

export interface OllamaStatus {
  connected: boolean;
  models: string[];
  message: string;
}

export type AppStep = 'configure' | 'pick-topic' | 'post-output';