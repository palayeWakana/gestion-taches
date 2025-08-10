import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from "../sidebar/sidebar.component";

interface TeamLeader {
score: number;
  id: string;
  name: string;
  team: string;
  avatar: string;
  teamSize: number;
  leadershipScore: number;
  teamEfficiency: number;
  objectivesReached: number;
  teamSatisfaction: number;
  status: 'online' | 'busy' | 'away';
  evaluationPeriod: string;
  lastEvaluationDate: string;
  lastComment: string;
}

interface LeadershipCriteria {
  name: string;
  label: string;
  description: string;
  weight: number;
}

interface LeadershipSkill {
  name: string;
  level: number;
}

interface NewEvaluation {
  leaderId: string;
  period: string;
  criteria: { [key: string]: number };
  comment: string;
}

@Component({
  selector: 'app-supervision',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './supervision.component.html',
  styleUrls: ['./supervision.component.css']
})
export class SupervisionComponent {
  viewMode: 'overview' | 'evaluation' = 'overview';
  searchTerm = '';
  selectedPeriod = 'all';
  selectedPerformance = 'all';

  newEvaluation: NewEvaluation = {
    leaderId: '',
    period: '',
    criteria: {},
    comment: ''
  };

  leadershipCriteria: LeadershipCriteria[] = [
    { name: 'teamManagement', label: 'Gestion d\'équipe', description: 'Capacité à organiser et diriger l\'équipe', weight: 25 },
    { name: 'communication', label: 'Communication', description: 'Clarté et efficacité dans la communication', weight: 20 },
    { name: 'decisionMaking', label: 'Prise de décision', description: 'Qualité et rapidité des décisions', weight: 20 },
    { name: 'problemSolving', label: 'Résolution problèmes', description: 'Capacité à résoudre les conflits et obstacles', weight: 15 },
    { name: 'mentoring', label: 'Mentorat', description: 'Accompagnement et développement des membres', weight: 10 },
    { name: 'innovation', label: 'Innovation', description: 'Apport d\'idées nouvelles et amélioration continue', weight: 10 }
  ];

  teamLeaders: TeamLeader[] = [
    {
      id: '1',
      name: 'Alexandre Durand',
      team: 'Développement',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
      teamSize: 6,
      leadershipScore: 17.2,
      teamEfficiency: 94,
      objectivesReached: 92,
      teamSatisfaction: 4.5,
      status: 'online',
      evaluationPeriod: 'Août 2024',
      lastEvaluationDate: '2024-08-01',
      lastComment: 'Excellent leadership, équipe très motivée et productive. Continue sur cette lancée.',
      score:12
    },
    {
      id: '2',
      name: 'Camille Bernard',
      team: 'Design & UX',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b500',
      teamSize: 4,
      leadershipScore: 15.8,
      teamEfficiency: 88,
      objectivesReached: 85,
      teamSatisfaction: 4.2,
      status: 'busy',
      evaluationPeriod: 'Août 2024',
      lastEvaluationDate: '2024-08-01',
      lastComment: 'Bonne gestion créative, mais pourrait améliorer la communication avec les autres équipes.',
      score:12

    },
    {
      id: '3',
      name: 'Lucas Moreau',
      team: 'Infrastructure',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      teamSize: 3,
      leadershipScore: 16.5,
      teamEfficiency: 91,
      objectivesReached: 89,
      teamSatisfaction: 4.3,
      status: 'online',
      evaluationPeriod: 'Août 2024',
      lastEvaluationDate: '2024-08-01',
      lastComment: 'Très technique, équipe bien organisée. Excellent sur les aspects DevOps.',
      score:12

    },
    {
      id: '4',
      name: 'Sarah Chen',
      team: 'Qualité & Tests',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
      teamSize: 5,
      leadershipScore: 14.2,
      teamEfficiency: 82,
      objectivesReached: 78,
      teamSatisfaction: 3.9,
      status: 'away',
      evaluationPeriod: 'Août 2024',
      lastEvaluationDate: '2024-08-01',
      lastComment: 'Compétente techniquement, mais doit travailler sur la motivation d\'équipe.',
      score:12

    }
  ];

  filteredLeaders: TeamLeader[] = [...this.teamLeaders];

  toggleViewMode() {
    this.viewMode = this.viewMode === 'overview' ? 'evaluation' : 'overview';
  }

  setCriteriaValue(criteriaName: string, value: number) {
    this.newEvaluation.criteria[criteriaName] = value;
  }

  getCriteriaValue(criteriaName: string): number {
    return this.newEvaluation.criteria[criteriaName] || 0;
  }

  calculateLeadershipScore(): number {
    let totalScore = 0;
    let totalWeight = 0;

    this.leadershipCriteria.forEach(criteria => {
      const value = this.getCriteriaValue(criteria.name);
      if (value > 0) {
        totalScore += (value / 5) * 20 * (criteria.weight / 100);
        totalWeight += criteria.weight;
      }
    });

    return totalWeight > 0 ? Math.round((totalScore / totalWeight) * 100) / 100 : 0;
  }

  getLeadershipBadgeColor(): string {
    const score = this.calculateLeadershipScore();
    if (score >= 16) return 'bg-green-100 text-green-700 border-green-300';
    if (score >= 12) return 'bg-blue-100 text-blue-700 border-blue-300';
    if (score >= 8) return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    return 'bg-red-100 text-red-700 border-red-300';
  }

  saveEvaluation() {
    if (this.newEvaluation.leaderId && this.newEvaluation.period && Object.keys(this.newEvaluation.criteria).length > 0) {
      const leader = this.teamLeaders.find(l => l.id === this.newEvaluation.leaderId);
      if (leader) {
        leader.leadershipScore = this.calculateLeadershipScore();
        leader.evaluationPeriod = this.newEvaluation.period;
        leader.lastEvaluationDate = new Date().toISOString().split('T')[0];
        leader.lastComment = this.newEvaluation.comment;
      }
      
      this.resetForm();
      this.viewMode = 'overview';
    }
  }

  resetForm() {
    this.newEvaluation = {
      leaderId: '',
      period: '',
      criteria: {},
      comment: ''
    };
  }

  filterLeaders() {
    this.filteredLeaders = this.teamLeaders.filter(leader => {
      const matchesSearch = !this.searchTerm || 
        leader.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        leader.team.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesPeriod = this.selectedPeriod === 'all' || 
        leader.evaluationPeriod.includes(this.selectedPeriod);

      const matchesPerformance = this.selectedPerformance === 'all' || 
        this.getPerformanceCategory(leader.leadershipScore) === this.selectedPerformance;

      return matchesSearch && matchesPeriod && matchesPerformance;
    });
  }

  getPerformanceCategory(score: number): string {
    if (score >= 16) return 'excellent';
    if (score >= 12) return 'good';
    if (score >= 8) return 'average';
    return 'poor';
  }

  getTeamLeadersCount(): number {
    return this.teamLeaders.length;
  }

  getAverageLeadershipScore(): number {
    const total = this.teamLeaders.reduce((sum, leader) => sum + leader.leadershipScore, 0);
    return Math.round((total / this.teamLeaders.length) * 10) / 10;
  }

  getObjectivesAchieved(): number {
    const total = this.teamLeaders.reduce((sum, leader) => sum + leader.objectivesReached, 0);
    return Math.round(total / this.teamLeaders.length);
  }

  getTotalTeamsManaged(): number {
    return this.teamLeaders.reduce((sum, leader) => sum + leader.teamSize, 0);
  }

  getTopLeaders(): TeamLeader[] {
    return [...this.teamLeaders]
      .sort((a, b) => b.leadershipScore - a.leadershipScore)
      .slice(0, 3);
  }

  getStars(score: number): string[] {
    const stars = [];
    const starCount = Math.round((score / 20) * 5);
    for (let i = 0; i < 5; i++) {
      stars.push(i < starCount ? 'full' : 'empty');
    }
    return stars;
  }

  getStatusBadge(status: string): string {
    switch (status) {
      case 'online': return 'bg-green-500 text-white';
      case 'busy': return 'bg-orange-500 text-white';
      case 'away': return 'bg-red-500 text-white';
      default: return 'bg-neutral-500 text-white';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'online': return '✓';
      case 'busy': return '●';
      case 'away': return '✕';
      default: return '?';
    }
  }

  getScoreBadgeColor(score: number): string {
    if (score >= 16) return 'bg-green-100 text-green-700 border-green-300';
    if (score >= 12) return 'bg-blue-100 text-blue-700 border-blue-300';
    if (score >= 8) return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    return 'bg-red-100 text-red-700 border-red-300';
  }

  getLeadershipSkills(leaderId: string): LeadershipSkill[] {
    // Simulation des compétences basées sur l'ID
    const baseSkills = [
      { name: 'Communication', level: 0 },
      { name: 'Gestion équipe', level: 0 },
      { name: 'Prise décision', level: 0 },
      { name: 'Innovation', level: 0 }
    ];

    // Simulation de données différentes par leader
    const skillMap: { [key: string]: number[] } = {
      '1': [5, 5, 4, 4],
      '2': [4, 4, 4, 5],
      '3': [4, 5, 5, 3],
      '4': [3, 3, 4, 3]
    };

    const levels = skillMap[leaderId] || [3, 3, 3, 3];
    return baseSkills.map((skill, index) => ({
      ...skill,
      level: levels[index]
    }));
  }

  getSkillColor(level: number): string {
    if (level >= 5) return 'bg-green-500';
    if (level >= 4) return 'bg-blue-500';
    if (level >= 3) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  evaluateLeader(leaderId: string) {
    this.newEvaluation.leaderId = leaderId;
    this.viewMode = 'evaluation';
  }

  viewTeamDetails(leaderId: string) {
    console.log('Voir détails équipe:', leaderId);
  }

  assignTask(leaderId: string) {
    console.log('Assigner tâche managériale:', leaderId);
  }
}