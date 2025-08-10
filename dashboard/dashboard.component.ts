import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';
import { SidebarComponent } from "../sidebar/sidebar.component";

Chart.register(...registerables);

interface StatCard {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: string;
  color: string;
}

interface RecentActivity {
  user: string;
  action: string;
  task: string;
  time: string;
  avatar: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SidebarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, AfterViewInit {
  
  statCards: StatCard[] = [
    {
      title: 'Tâches Totales',
      value: '234',
      subtitle: 'Cette semaine',
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
      trend: 'up',
      trendValue: '+12%',
      color: 'bg-gradient-to-br from-blue-500 to-primary-600'
    },
    {
      title: 'Terminées',
      value: '189',
      subtitle: '80.7% du total',
      icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      trend: 'up',
      trendValue: '+8%',
      color: 'bg-gradient-to-br from-green-500 to-emerald-600'
    },
    {
      title: 'En Retard',
      value: '12',
      subtitle: '5.1% du total',
      icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
      trend: 'down',
      trendValue: '-3%',
      color: 'bg-gradient-to-br from-red-500 to-secondary-600'
    },
    {
      title: 'Équipes Actives',
      value: '8',
      subtitle: '47 membres',
      icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857',
      trend: 'stable',
      trendValue: '0%',
      color: 'bg-gradient-to-br from-purple-500 to-indigo-600'
    }
  ];

  recentActivities: RecentActivity[] = [
    {
      user: 'Marie Dubois',
      action: 'a terminé',
      task: 'Révision du design UI',
      time: 'il y a 5 min',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80'
    },
    {
      user: 'Jean Martin',
      action: 'a créé',
      task: 'Analyse des performances Q3',
      time: 'il y a 12 min',
      avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80'
    },
    {
      user: 'Sophie Leroy',
      action: 'a mis à jour',
      task: 'Documentation API',
      time: 'il y a 25 min',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80'
    },
    {
      user: 'Thomas Rousseau',
      action: 'a assigné',
      task: 'Test intégration mobile',
      time: 'il y a 1h',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80'
    }
  ];

  private performanceChart: Chart | null = null;
  private taskStatusChart: Chart | null = null;
  private teamProductivityChart: Chart | null = null;

  ngOnInit() {
    // Initialisation des données
  }

  ngAfterViewInit() {
    this.initializeCharts();
  }

  private initializeCharts() {
    this.createPerformanceChart();
    this.createTaskStatusChart();
    this.createTeamProductivityChart();
  }

  private createPerformanceChart() {
    const ctx = document.getElementById('performanceChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.performanceChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
        datasets: [
          {
            label: 'Performance Équipe',
            data: [85, 78, 92, 88, 94, 91],
            borderColor: '#2E56A3',
            backgroundColor: 'rgba(46, 86, 163, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#2E56A3',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 6
          },
          {
            label: 'Objectif',
            data: [90, 90, 90, 90, 90, 90],
            borderColor: '#E43D75',
            backgroundColor: 'rgba(228, 61, 117, 0.1)',
            borderWidth: 2,
            borderDash: [5, 5],
            fill: false,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              padding: 20,
              font: {
                size: 12
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  private createTaskStatusChart() {
    const ctx = document.getElementById('taskStatusChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.taskStatusChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Terminées', 'En cours', 'En retard', 'À faire'],
        datasets: [{
          data: [189, 23, 12, 10],
          backgroundColor: [
            '#10B981',
            '#2E56A3',
            '#E43D75',
            '#F59E0B'
          ],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true,
              font: {
                size: 12
              }
            }
          }
        },
        cutout: '70%'
      }
    });
  }

  private createTeamProductivityChart() {
    const ctx = document.getElementById('teamProductivityChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.teamProductivityChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Dev Frontend', 'Dev Backend', 'Design UI/UX', 'QA Testing', 'DevOps', 'Marketing'],
        datasets: [{
          label: 'Productivité (%)',
          data: [94, 87, 91, 83, 89, 76],
          backgroundColor: [
            '#2E56A3',
            '#E43D75',
            '#10B981',
            '#F59E0B',
            '#8B5CF6',
            '#06B6D4'
          ],
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  getTrendIcon(trend: string): string {
    switch(trend) {
      case 'up': return 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6';
      case 'down': return 'M13 17h8m0 0V9m0 8l-8-8-4 4-6-6';
      default: return 'M20 12H4';
    }
  }

  getTrendColor(trend: string): string {
    switch(trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      default: return 'text-neutral-600';
    }
  }
}