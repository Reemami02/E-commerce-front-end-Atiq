import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './components/sidebar/sidebar';
import { DashboardHeader } from './shared/header/header';

@Component({
  imports: [RouterOutlet, Sidebar, DashboardHeader],
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
