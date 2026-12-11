import { Component } from '@angular/core';
import { NgFor } from '@angular/common';  // ✅ Import NgFor
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-featured-projects',
  standalone: true,
  imports: [NgFor, CommonModule],  // ✅ Include NgFor
  templateUrl: './featured-projects.component.html',
  styleUrls: ['./featured-projects.component.css']
})
export class FeaturedProjectsComponent {
  projects = [
        {
      title: 'Community Resource Platform (.NET 10 / Angular)',
      tech: 'C#, .NET 10, ASP.NET Core Web API, Angular, TypeScript, SQL Server, EF Core, Docker, Azure',
      description: 'Developed a full-stack web application that helps users discover community resources and organizations offering local assistance.',
      features: [
        'Built REST APIs for organization and resource management',
        'Implemented search, filtering, pagination, and CRUD operations',
        'Designed a layered backend architecture',
        'Integrated NYC Open Data for public assistance information',
        'Implemented automated backend and frontend tests',
        'Configured GitHub Actions CI and deployed to Azure Container Apps'
      ],
      impact: 'Demonstrates end-to-end full-stack development, cloud deployment, and automated testing.',
      link: 'https://github.com/iyuda/community-resource-platform',
      demoLink: 'https://community-resource-ui.proudbeach-6642613d.canadaeast.azurecontainerapps.io'
    },
    {
      title: 'ItorahAdmin (Blazor Web Application)',
      tech: 'Blazor Server, .NET Core, Syncfusion, SQL Server',
      description: 'Developed a full-stack Blazor application for managing special guides, PDFs, and categories.',
      features: ['Built a responsive UI', 'Designed efficient database structures', 'Implemented role-based access'],
      impact: 'Improved content accessibility and usability.',
      link: 'https://github.com/iyuda/itorahadmin'
    },
    {
      title: 'Developer Portfolio (Angular 19)',
      tech: 'Angular 19, SCSS, GitHub Pages',
      description: 'Created a personal portfolio site to showcase projects and resume.',
      features: ['Responsive layout', 'Sticky navbar', 'GitHub Pages deployment'],
      impact: 'Improved professional presence and visibility.',
      link: 'https://iyuda.github.io'
    },

    {
      title: 'CEMS API Poster (REST API)',
      tech: 'C#, REST API, JSON, EMS Role Integration',
      description: 'Built a tool to post data to the CEMS system via a REST API for internal compliance logging.',
      features: ['Automated payload formatting', 'Error handling with retry logic', 'Command-line interface'],
      impact: 'Simplified communication with third-party systems and ensured data consistency.',
      link: 'https://github.com/iyuda/CEMSApiPoster'
    },
    {
      title: 'Tracks.NET Core (.Net Core MVC)',
      tech: '.NET Core, SQL Server, Custom UI Framework',
      description: 'Migrated and extended legacy tracking software for Parabit Systems using modern .NET architecture.',
      features: ['Modular structure', 'User session tracking', 'Enhanced security integration'],
      impact: 'Improved system maintainability and modernized the codebase.',
      link: 'https://github.com/iyuda/tracks.Net.Core'
    }
    
  ];
}
