import { Component, inject, Injectable } from '@angular/core';
import { PipelineService } from '../../services/pipeline.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
@Injectable({providedIn: 'root'})
export class HeaderComponent {
  svc = inject(PipelineService);
}
