import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  menu = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: 'bi-speedometer2'
    },
    {
      label: 'Quejas y Reclamos',
      route: '/cases',
      icon: 'bi-chat-left-text'
    },
    {
      label: 'Nuevo Caso',
      route: '/cases/create',
      icon: 'bi-plus-circle'
    }
  ];
}

