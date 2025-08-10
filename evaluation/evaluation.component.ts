import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from "../sidebar/sidebar.component";

interface Evaluation {
  id: number;
  memberId: number;
  memberName: string;
  memberAvatar: string;
  team: string;
  week: string;
  rating: number;
  maxRating: number;
  comment: string;
  evaluator: string;
  date: Date;
  criteria: Record<string, number>;
}

interface EvaluationCriteria {
  name: string;
  label: string;
  weight: number;
}

@Component({
  selector: 'app-evaluation',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './evaluation.component.html',
  styleUrls: ['./evaluation.component.css']
})
export class EvaluationComponent implements OnInit {
  
  selectedWeek = 'current';
  selectedTeam = 'all';
  viewMode: 'grid' | 'form' = 'grid';
  searchTerm = '';
  

  weekOptions = [
    { value: 'current', label: 'Semaine Actuelle' },
    { value: 'last', label: 'Semaine Dernière' },
    { value: 'week-2', label: 'Il y a 2 semaines' },
    { value: 'week-3', label: 'Il y a 3 semaines' }
  ];

  teams = ['all', 'Dev Frontend', 'Dev Backend', 'Design UI/UX', 'QA Testing', 'DevOps', 'Marketing'];

  evaluationCriteria: EvaluationCriteria[] = [
    { name: 'qualityWork', label: 'Qualité du travail', weight: 30 },
    { name: 'deadlineRespect', label: 'Respect des délais', weight: 25 },
    { name: 'teamwork', label: 'Travail d\'équipe', weight: 20 },
    { name: 'communication', label: 'Communication', weight: 15 },
    { name: 'initiative', label: 'Initiative', weight: 10 }
  ];

  evaluations: Evaluation[] = [
    {
      id: 1,
      memberId: 1,
      memberName: 'Marie Dubois',
      memberAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'Design UI/UX',
      week: 'Semaine 32',
      rating: 18,
      maxRating: 20,
      comment: 'Excellent travail sur les maquettes. Très créative et respecte les délais.',
      evaluator: 'Admin User',
      date: new Date('2024-08-05'),
      criteria: {
        qualityWork: 5,
        deadlineRespect: 4,
        teamwork: 4,
        communication: 5,
        initiative: 4
      }
    },
    {
      id: 2,
      memberId: 2,
      memberName: 'Jean Martin',
      memberAvatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'Dev Backend',
      week: 'Semaine 32',
      rating: 16,
      maxRating: 20,
      comment: 'Bon développeur, code propre mais peut améliorer la communication.',
      evaluator: 'Admin User',
      date: new Date('2024-08-05'),
      criteria: {
        qualityWork: 4,
        deadlineRespect: 4,
        teamwork: 3,
        communication: 3,
        initiative: 3
      }
    },
    {
      id: 3,
      memberId: 3,
      memberName: 'Sophie Leroy',
      memberAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'QA Testing',
      week: 'Semaine 32',
      rating: 17,
      maxRating: 20,
      comment: 'Très méthodique, trouve toujours les bugs critiques.',
      evaluator: 'Admin User',
      date: new Date('2024-08-05'),
      criteria: {
        qualityWork: 5,
        deadlineRespect: 4,
        teamwork: 4,
        communication: 4,
        initiative: 3
      }
    },
    {
      id: 4,
      memberId: 4,
      memberName: 'Thomas Rousseau',
      memberAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'DevOps',
      week: 'Semaine 32',
      rating: 19,
      maxRating: 20,
      comment: 'Performance exceptionnelle, infrastructure impeccable.',
      evaluator: 'Admin User',
      date: new Date('2024-08-05'),
      criteria: {
        qualityWork: 5,
        deadlineRespect: 5,
        teamwork: 4,
        communication: 4,
        initiative: 5
      }
    },
    {
      id: 5,
      memberId: 5,
      memberName: 'Emma Wilson',
      memberAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      team: 'Dev Frontend',
      week: 'Semaine 32',
      rating: 15,
      maxRating: 20,
      comment: 'Bonne progression, continue ses efforts sur Angular.',
      evaluator: 'Admin User',
      date: new Date('2024-08-05'),
      criteria: {
        qualityWork: 3,
        deadlineRespect: 4,
        teamwork: 4,
        communication: 3,
        initiative: 3
      }
    }
  ];

  filteredEvaluations: Evaluation[] = [];
  
  newEvaluation: Partial<Evaluation> = {
    memberId: undefined,
    rating: 0,
    maxRating: 20,
    comment: '',
    criteria: {
      qualityWork: 3,
      deadlineRespect: 3,
      teamwork: 3,
      communication: 3,
      initiative: 3
    }
  };

  // Mapping pour récupérer les informations des membres
  private memberData: Record<number, { name: string; team: string; avatar: string }> = {
    1: { name: 'Marie Dubois', team: 'Design UI/UX', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    2: { name: 'Jean Martin', team: 'Dev Backend', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    3: { name: 'Sophie Leroy', team: 'QA Testing', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    4: { name: 'Thomas Rousseau', team: 'DevOps', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    5: { name: 'Emma Wilson', team: 'Dev Frontend', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' }
  };

  ngOnInit() {
    this.filteredEvaluations = this.evaluations;
  }

  filterEvaluations() {
    this.filteredEvaluations = this.evaluations.filter(evaluation => {
      const matchesTeam = this.selectedTeam === 'all' || evaluation.team === this.selectedTeam;
      const matchesSearch = !this.searchTerm || 
        evaluation.memberName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        evaluation.team.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesTeam && matchesSearch;
    });
  }

  getStars(rating: number, maxRating: number = 20): string[] {
    const normalizedRating = (rating / maxRating) * 5; // Convert to 5-star scale
    const fullStars = Math.floor(normalizedRating);
    const hasHalfStar = normalizedRating % 1 >= 0.5;
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('full');
    }
    
    if (hasHalfStar) {
      stars.push('half');
    }
    
    while (stars.length < 5) {
      stars.push('empty');
    }
    
    return stars;
  }

  getRatingColor(rating: number, maxRating: number = 20): string {
    const percentage = (rating / maxRating) * 100;
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    if (percentage >= 60) return 'text-orange-600';
    return 'text-red-600';
  }

  getRatingBadgeColor(rating: number, maxRating: number = 20): string {
    const percentage = (rating / maxRating) * 100;
    if (percentage >= 90) return 'bg-green-100 text-green-800 border-green-200';
    if (percentage >= 80) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (percentage >= 70) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (percentage >= 60) return 'bg-orange-100 text-orange-800 border-orange-200';
    return 'bg-red-100 text-red-800 border-red-200';
  }

  // Helper method to get criteria value safely
  getCriteriaValue(criteria: Record<string, number>, criteriaName: string): number {
    return criteria[criteriaName] || 0;
  }

  // Helper method to set criteria value safely
  setCriteriaValue(criteriaName: string, value: number): void {
    if (this.newEvaluation.criteria) {
      this.newEvaluation.criteria[criteriaName] = value;
    }
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('fr-FR', { 
      day: 'numeric', 
      month: 'long',
      year: 'numeric'
    }).format(date);
  }

  toggleViewMode() {
    this.viewMode = this.viewMode === 'grid' ? 'form' : 'grid';
  }

  saveEvaluation() {
    if (this.newEvaluation.memberId && this.newEvaluation.comment?.trim()) {
      const memberInfo = this.memberData[this.newEvaluation.memberId];
      const weekLabel = this.weekOptions.find(w => w.value === this.selectedWeek)?.label || 'Semaine Actuelle';
      
      const evaluation: Evaluation = {
        id: this.evaluations.length + 1,
        memberId: this.newEvaluation.memberId,
        memberName: memberInfo?.name || 'Membre Inconnu',
        memberAvatar: memberInfo?.avatar || '',
        team: memberInfo?.team || 'Équipe Inconnue',
        week: weekLabel,
        rating: this.calculateOverallRating(),
        maxRating: 20,
        comment: this.newEvaluation.comment,
        evaluator: 'Admin User',
        date: new Date(),
        criteria: { ...this.newEvaluation.criteria! }
      };
      
      this.evaluations.unshift(evaluation);
      this.filterEvaluations();
      this.resetForm();
      this.viewMode = 'grid';
      
      // Optionnel : afficher un message de succès
      console.log('Évaluation enregistrée avec succès');
    } else {
      console.warn('Veuillez remplir tous les champs obligatoires');
    }
  }

  resetForm() {
    this.newEvaluation = {
      memberId: undefined,
      rating: 0,
      maxRating: 20,
      comment: '',
      criteria: {
        qualityWork: 3,
        deadlineRespect: 3,
        teamwork: 3,
        communication: 3,
        initiative: 3
      }
    };
  }
  
  calculateOverallRating(): number {
    if (!this.newEvaluation.criteria) return 0;
    
    let totalScore = 0;
    let totalWeight = 0;
    
    this.evaluationCriteria.forEach(criteria => {
      const score = this.getCriteriaValue(this.newEvaluation.criteria!, criteria.name);
      totalScore += score * criteria.weight;
      totalWeight += criteria.weight;
    });
    
    // Convertir le score pondéré sur une échelle de 20
    // Score max possible : 5 * 100 (poids total) = 500
    // On normalise donc : (totalScore / 500) * 20
    const normalizedScore = totalWeight > 0 ? (totalScore / (5 * totalWeight)) * 20 : 0;
    return Math.round(normalizedScore);
  }

  getAverageRating(): number {
    if (this.filteredEvaluations.length === 0) return 0;
    const total = this.filteredEvaluations.reduce((sum, evaluation) => sum + evaluation.rating, 0);
    return total / this.filteredEvaluations.length;
  }

  getTopPerformers(): Evaluation[] {
    return this.filteredEvaluations
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  }
}