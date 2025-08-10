import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from "../sidebar/sidebar.component";

interface Task {
  id: string;
  title: string;
  description: string;
  memberId: string;
  memberName: string;
  memberAvatar: string;
  team: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  status: 'on_time' | 'near_deadline' | 'overdue' | 'sursis';
  dueDate: string;
  createdDate: string;
  justification?: string;
  sursisAllowed: boolean;
  sursisMaxDays?: number;
  daysRemaining?: number;
}

interface Member {
  id: string;
  name: string;
  team: string;
  avatar: string;
}

interface PriorityLevel {
  level: 'P1' | 'P2' | 'P3' | 'P4';
  name: string;
  icon: string;
  description: string;
}

interface NewAssignation {
  taskId: string;
  memberId: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4' | '';
  dueDate: string;
  justification: string;
  sursisAllowed: boolean;
  sursisMaxDays: number;
}

@Component({
  selector: 'app-priorites-delais',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './priorites-delais.component.html',
  styleUrls: ['./priorites-delais.component.css']
})
export class PrioritesDelaisComponent {
  viewMode: 'list' | 'form' = 'list';
  searchTerm = '';
  selectedPriority = 'all';
  selectedStatus = 'all';
  selectedTeam = 'all';

  newAssignation: NewAssignation = {
    taskId: '',
    memberId: '',
    priority: '',
    dueDate: '',
    justification: '',
    sursisAllowed: false,
    sursisMaxDays: 3
  };

  priorityLevels: PriorityLevel[] = [
    { level: 'P1', name: 'Critique (P1)', icon: '🔴', description: 'Urgent - À traiter immédiatement' },
    { level: 'P2', name: 'Haute (P2)', icon: '🟠', description: 'Important - Dans les 24-48h' },
    { level: 'P3', name: 'Moyenne (P3)', icon: '🟡', description: 'Normal - Dans la semaine' },
    { level: 'P4', name: 'Basse (P4)', icon: '🟢', description: 'Faible - Quand possible' }
  ];

  members: Member[] = [
    { id: '1', name: 'Marie Dubois', team: 'Design UI/UX', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612-8500' },
    { id: '2', name: 'Jean Martin', team: 'Dev Backend', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e' },
    { id: '3', name: 'Sophie Leroy', team: 'QA Testing', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80' },
    { id: '4', name: 'Thomas Rousseau', team: 'DevOps', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e' },
    { id: '5', name: 'Emma Wilson', team: 'Dev Frontend', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb' }
  ];

  availableTasks = [
    { id: '1', title: 'Refonte interface utilisateur' },
    { id: '2', title: 'API authentification' },
    { id: '3', title: 'Tests automatisés' },
    { id: '4', title: 'Déploiement production' },
    { id: '5', title: 'Optimisation base de données' }
  ];

  teams = ['Design UI/UX', 'Dev Backend', 'Dev Frontend', 'QA Testing', 'DevOps'];

  tasks: Task[] = [
    {
      id: '1',
      title: 'Refonte interface utilisateur',
      description: 'Redesign complet de l\'interface principale avec nouvelle charte graphique',
      memberId: '1',
      memberName: 'Marie Dubois',
      memberAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612-8500',
      team: 'Design UI/UX',
      priority: 'P1',
      status: 'overdue',
      dueDate: '2024-08-05',
      createdDate: '2024-07-25',
      justification: 'Client prioritaire, deadline critique pour le lancement',
      sursisAllowed: true,
      sursisMaxDays: 5,
      daysRemaining: -4
    },
    {
      id: '2',
      title: 'API authentification',
      description: 'Développement du système d\'authentification sécurisé',
      memberId: '2',
      memberName: 'Jean Martin',
      memberAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      team: 'Dev Backend',
      priority: 'P2',
      status: 'near_deadline',
      dueDate: '2024-08-12',
      createdDate: '2024-08-01',
      justification: 'Prérequis pour les fonctionnalités utilisateur',
      sursisAllowed: false,
      daysRemaining: 3
    },
    {
      id: '3',
      title: 'Tests automatisés',
      description: 'Mise en place de la suite de tests automatisés',
      memberId: '3',
      memberName: 'Sophie Leroy',
      memberAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
      team: 'QA Testing',
      priority: 'P3',
      status: 'on_time',
      dueDate: '2024-08-20',
      createdDate: '2024-08-02',
      justification: 'Nécessaire pour maintenir la qualité',
      sursisAllowed: true,
      sursisMaxDays: 3,
      daysRemaining: 11
    }
  ];

  filteredTasks: Task[] = [...this.tasks];

  toggleViewMode() {
    this.viewMode = this.viewMode === 'list' ? 'form' : 'list';
  }

  selectPriority(level: 'P1' | 'P2' | 'P3' | 'P4') {
    this.newAssignation.priority = level;
  }

  saveAssignation() {
    if (this.newAssignation.taskId && this.newAssignation.memberId && this.newAssignation.priority && this.newAssignation.dueDate) {
      const selectedTask = this.availableTasks.find(t => t.id === this.newAssignation.taskId);
      const selectedMember = this.members.find(m => m.id === this.newAssignation.memberId);
      
      if (selectedTask && selectedMember) {
        const newTask: Task = {
          id: Date.now().toString(),
          title: selectedTask.title,
          description: `Tâche assignée avec priorité ${this.newAssignation.priority}`,
          memberId: selectedMember.id,
          memberName: selectedMember.name,
          memberAvatar: selectedMember.avatar,
          team: selectedMember.team,
          priority: this.newAssignation.priority,
          status: 'on_time',
          dueDate: this.newAssignation.dueDate,
          createdDate: new Date().toISOString().split('T')[0],
          justification: this.newAssignation.justification,
          sursisAllowed: this.newAssignation.sursisAllowed,
          sursisMaxDays: this.newAssignation.sursisMaxDays,
          daysRemaining: this.calculateDaysRemaining(this.newAssignation.dueDate)
        };

        this.tasks.unshift(newTask);
        this.filterTasks();
        this.resetForm();
        this.viewMode = 'list';
      }
    }
  }

  resetForm() {
    this.newAssignation = {
      taskId: '',
      memberId: '',
      priority: '',
      dueDate: '',
      justification: '',
      sursisAllowed: false,
      sursisMaxDays: 3
    };
  }

  filterTasks() {
    this.filteredTasks = this.tasks.filter(task => {
      const matchesSearch = !this.searchTerm || 
        task.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        task.memberName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        task.team.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesPriority = this.selectedPriority === 'all' || task.priority === this.selectedPriority;
      const matchesStatus = this.selectedStatus === 'all' || task.status === this.selectedStatus;
      const matchesTeam = this.selectedTeam === 'all' || task.team === this.selectedTeam;

      return matchesSearch && matchesPriority && matchesStatus && matchesTeam;
    });
  }

  getCriticalTasks(): number {
    return this.tasks.filter(t => t.priority === 'P1').length;
  }

  getOverdueTasks(): number {
    return this.tasks.filter(t => t.status === 'overdue').length;
  }

  getSursisCount(): number {
    return this.tasks.filter(t => t.status === 'sursis').length;
  }

  getOnTimeTasks(): number {
    return this.tasks.filter(t => t.status === 'on_time').length;
  }

  calculateDaysRemaining(dueDate: string): number {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getPriorityBadgeColor(priority: string): string {
    switch (priority) {
      case 'P1': return 'bg-red-100 text-red-700 border border-red-200';
      case 'P2': return 'bg-orange-100 text-orange-700 border border-orange-200';
      case 'P3': return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      case 'P4': return 'bg-green-100 text-green-700 border border-green-200';
      default: return 'bg-neutral-100 text-neutral-700 border border-neutral-200';
    }
  }

  getStatusBadgeColor(status: string): string {
    switch (status) {
      case 'on_time': return 'bg-green-100 text-green-700 border border-green-200';
      case 'near_deadline': return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      case 'overdue': return 'bg-red-100 text-red-700 border border-red-200';
      case 'sursis': return 'bg-blue-100 text-blue-700 border border-blue-200';
      default: return 'bg-neutral-100 text-neutral-700 border border-neutral-200';
    }
  }

  getPriorityIcon(priority: string): string {
    switch (priority) {
      case 'P1': return '🔴';
      case 'P2': return '🟠';
      case 'P3': return '🟡';
      case 'P4': return '🟢';
      default: return '⚪';
    }
  }

  getPriorityName(priority: string): string {
    switch (priority) {
      case 'P1': return 'Critique';
      case 'P2': return 'Haute';
      case 'P3': return 'Moyenne';
      case 'P4': return 'Basse';
      default: return 'Non définie';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'on_time': return '✅';
      case 'near_deadline': return '🟡';
      case 'overdue': return '🔴';
      case 'sursis': return '📋';
      default: return '⚪';
    }
  }

  getStatusName(status: string): string {
    switch (status) {
      case 'on_time': return 'Dans les temps';
      case 'near_deadline': return 'Proche échéance';
      case 'overdue': return 'En retard';
      case 'sursis': return 'Sursis accordé';
      default: return 'Non défini';
    }
  }

  getDateColor(dueDate: string): string {
    const daysRemaining = this.calculateDaysRemaining(dueDate);
    if (daysRemaining < 0) return 'text-red-600';
    if (daysRemaining <= 3) return 'text-orange-600';
    return 'text-neutral-900';
  }

  getDaysRemainingColor(daysRemaining: number): string {
    if (daysRemaining < 0) return 'text-red-600';
    if (daysRemaining <= 3) return 'text-orange-600';
    return 'text-green-600';
  }

  getDaysRemainingText(daysRemaining: number): string {
    if (daysRemaining < 0) return `${Math.abs(daysRemaining)} jours de retard`;
    if (daysRemaining === 0) return 'Échéance aujourd\'hui';
    if (daysRemaining === 1) return '1 jour restant';
    return `${daysRemaining} jours restants`;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  grantSursis(taskId: string) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      const newDueDate = new Date(task.dueDate);
      newDueDate.setDate(newDueDate.getDate() + (task.sursisMaxDays || 3));
      task.dueDate = newDueDate.toISOString().split('T')[0];
      task.status = 'sursis';
      task.daysRemaining = this.calculateDaysRemaining(task.dueDate);
      this.filterTasks();
    }
  }

  reassignTask(taskId: string) {
    // Logique de réassignation
    console.log('Réassigner la tâche:', taskId);
  }

  editPriority(taskId: string) {
    // Logique d'édition de priorité
    console.log('Modifier priorité:', taskId);
  }
}