import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { HeaderComponent } from './shell/header/header.component';
import { ConfigureComponent } from './components/configure/configure.component';
import { PickTopicComponent } from './components/pick-topic/pick-topic.component';
import { PostOutputComponent } from './components/post-output/post-output.component';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  providers: [provideHttpClient()],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HeaderComponent,
    ConfigureComponent,
    PickTopicComponent,
    PostOutputComponent    
  ]
})
export class AppModule { }
