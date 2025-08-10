import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';
import { SidebarComponent } from "../sidebar/sidebar.component";

Chart.register(...registerables);

interface PerformanceMetrics {
  memberId: number;
  memberName: string;
  memberAvatar: string;
  team: string;
  month: string;
  completionRate: number;
  qualityScore: number;
  deadlineRespect: number;
  overallScore: number;
  tasksCompleted: number;
  tasksOnTime: number;
  averageRating: number;
  trend: 'up' | 'down' | 'stable';
}

interface TeamPerformance {
  teamName: string;
  averageScore: number;
  completionRate: number;
  memberCount: number;
  totalTasks: number;
  completedTasks: number;
  onTimeTasks: number;
  trend: 'up' | 'down' | 'stable';
}

@Component({
  selector: 'app-performance',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './performance.component.html',
  styleUrls: ['./performance.component.css']
})
export class PerformanceComponent implements OnInit, AfterViewInit {
  
  selectedMonth = 'current';
  selectedTeam = 'all';
  viewMode: 'individual' | 'team' = 'individual';

  monthOptions = [
    { value: 'current', label: 'Août 2024' },
    { value: 'last', label: 'Juillet 2024' },
    { value: 'month-2', label: 'Juin 2024' },
    { value: 'month-3', label: 'Mai 2024' }
  ];

  teams = ['all', 'Dev Frontend', 'Dev Backend', 'Design UI/UX', 'QA Testing', 'DevOps', 'Marketing'];

  individualPerformances: PerformanceMetrics[] = [
    {
      memberId: 1,
      memberName: 'Marie Dubois',
      memberAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'Design UI/UX',
      month: 'Août 2024',
      completionRate: 94,
      qualityScore: 4.8,
      deadlineRespect: 92,
      overallScore: 93,
      tasksCompleted: 15,
      tasksOnTime: 14,
      averageRating: 18.5,
      trend: 'up'
    },
    {
      memberId: 2,
      memberName: 'Jean Martin',
      memberAvatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'Dev Backend',
      month: 'Août 2024',
      completionRate: 87,
      qualityScore: 4.6,
      deadlineRespect: 85,
      overallScore: 86,
      tasksCompleted: 12,
      tasksOnTime: 10,
      averageRating: 16.8,
      trend: 'stable'
    },
    {
      memberId: 3,
      memberName: 'Sophie Leroy',
      memberAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'QA Testing',
      month: 'Août 2024',
      completionRate: 91,
      qualityScore: 4.7,
      deadlineRespect: 89,
      overallScore: 90,
      tasksCompleted: 18,
      tasksOnTime: 16,
      averageRating: 17.2,
      trend: 'up'
    },
    {
      memberId: 4,
      memberName: 'Thomas Rousseau',
      memberAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'DevOps',
      month: 'Août 2024',
      completionRate: 96,
      qualityScore: 4.9,
      deadlineRespect: 98,
      overallScore: 97,
      tasksCompleted: 8,
      tasksOnTime: 8,
      averageRating: 19.1,
      trend: 'up'
    },
    {
      memberId: 5,
      memberName: 'Emma Wilson',
      memberAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'Dev Frontend',
      month: 'Août 2024',
      completionRate: 82,
      qualityScore: 4.2,
      deadlineRespect: 78,
      overallScore: 80,
      tasksCompleted: 14,
      tasksOnTime: 11,
      averageRating: 15.8,
      trend: 'down'
    }
  ];

  teamPerformances: TeamPerformance[] = [
    {
      teamName: 'DevOps',
      averageScore: 97,
      completionRate: 96,
      memberCount: 2,
      totalTasks: 12,
      completedTasks: 12,
      onTimeTasks: 12,
      trend: 'up'
    },
    {
      teamName: 'Design UI/UX',
      averageScore: 93,
      completionRate: 94,
      memberCount: 4,
      totalTasks: 28,
      completedTasks: 26,
      onTimeTasks: 25,
      trend: 'up'
    },
    {
      teamName: 'QA Testing',
      averageScore: 90,
      completionRate: 91,
      memberCount: 3,
      totalTasks: 24,
      completedTasks: 22,
      onTimeTasks: 21,
      trend: 'stable'
    },
    {
      teamName: 'Dev Backend',
      averageScore: 86,
      completionRate: 87,
      memberCount: 6,
      totalTasks: 45,
      completedTasks: 39,
      onTimeTasks: 35,
      trend: 'stable'
    },
    {
      teamName: 'Dev Frontend',
      averageScore: 80,
      completionRate: 82,
      memberCount: 5,
      totalTasks: 38,
      completedTasks: 31,
      onTimeTasks: 28,
      trend: 'down'
    },
    {
      teamName: 'Marketing',
      averageScore: 76,
      completionRate: 78,
      memberCount: 4,
      totalTasks: 32,
      completedTasks: 25,
      onTimeTasks: 22,
      trend: 'up'
    }
  ];

  filteredIndividualPerformances: PerformanceMetrics[] = [];
  filteredTeamPerformances: TeamPerformance[] = [];

  private performanceTrendChart: Chart | null = null;
  private teamComparisonChart: Chart | null = null;

  ngOnInit() {
    this.filteredIndividualPerformances = this.individualPerformances;
    this.filteredTeamPerformances = this.teamPerformances;
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initializeCharts();
    }, 100);
  }

  private initializeCharts() {
    this.createPerformanceTrendChart();
    this.createTeamComparisonChart();
  }

  private createPerformanceTrendChart() {
    const ctx = document.getElementById('performanceTrendChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.performanceTrendChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mai', 'Juin', 'Juillet', 'Août'],
        datasets: [
          {
            label: 'Performance Moyenne',
            data: [82, 85, 88, 87],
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
            label: 'Objectif Mensuel',
            data: [85, 85, 85, 85],
            borderColor: '#E43D75',
            backgroundColor: 'transparent',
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
              padding: 20
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          }
        }
      }
    });
  }

  private createTeamComparisonChart() {
    const ctx = document.getElementById('teamComparisonChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.teamComparisonChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.teamPerformances.map(t => t.teamName),
        datasets: [{
          label: 'Score Global (%)',
          data: this.teamPerformances.map(t => t.averageScore),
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
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          }
        }
      }
    });
  }

  filterData() {
    this.filteredIndividualPerformances = this.individualPerformances.filter(perf => {
      const matchesTeam = this.selectedTeam === 'all' || perf.team === this.selectedTeam;
      return matchesTeam;
    });

    this.filteredTeamPerformances = this.teamPerformances.filter(team => {
      const matchesTeam = this.selectedTeam === 'all' || team.teamName === this.selectedTeam;
      return matchesTeam;
    });
  }

  getScoreColor(score: number): string {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  }

  getScoreBadgeColor(score: number): string {
    if (score >= 90) return 'bg-green-100 text-green-800 border-green-200';
    if (score >= 80) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (score >= 70) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (score >= 60) return 'bg-orange-100 text-orange-800 border-orange-200';
    return 'bg-red-100 text-red-800 border-red-200';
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

  toggleViewMode() {
    this.viewMode = this.viewMode === 'individual' ? 'team' : 'individual';
  }

  getAverageScore(): number {
    if (this.filteredTeamPerformances.length === 0) return 0;
    const total = this.filteredTeamPerformances.reduce((sum, team) => sum + team.averageScore, 0);
    return Math.round(total / this.filteredTeamPerformances.length);
  }
  
  getTopTeam(): TeamPerformance | null {
    if (this.filteredTeamPerformances.length === 0) return null;
    return this.filteredTeamPerformances.reduce((prev, current) => 
      (prev.averageScore > current.averageScore) ? prev : current
    );
  }
  
  getAverageCompletion(): number {
    if (this.filteredTeamPerformances.length === 0) return 0;
    const total = this.filteredTeamPerformances.reduce((sum, team) => sum + team.completionRate, 0);
    return Math.round(total / this.filteredTeamPerformances.length);
  }
}