
import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Toolbar } from '../toolbar/toolbar';
import { Map } from '../../features/map/map';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [Sidebar, Toolbar, Map],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayout {
}
