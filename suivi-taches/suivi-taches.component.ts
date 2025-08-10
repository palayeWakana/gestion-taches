import { Component, OnInit, Pipe } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from "../sidebar/sidebar.component";

interface Task {
  id: number;
  title: string;
  description: string;
  assignee: string;
  assigneeAvatar: string;
  team: string;
  status: 'completed' | 'in-progress' | 'overdue' | 'todo';
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  dueDate: Date;
  progress: number;
  tags: string[];
}

interface TeamMember {
  id: number;
  name: string;
  avatar: string;
  team: string;
  role: string;
  tasksCount: number;
  completedTasks: number;
  status: 'available' | 'busy' | 'absent';
}

interface NewTask {
  title: string;
  description: string;
  assignee: string;
  team: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  dueDate: string;
  tags: string;
}

@Component({
  selector: 'app-suivi-taches',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './suivi-taches.component.html',
  styleUrls: ['./suivi-taches.component.css']
})
export class SuiviTachesComponent implements OnInit {
  
  selectedTeam = 'all';
  selectedStatus = 'all';
  searchTerm = '';
  viewMode: 'grid' | 'list' = 'grid';
  showNewTaskModal = false;

  // Formulaire pour nouvelle tâche
  newTask: NewTask = {
    title: '',
    description: '',
    assignee: '',
    team: '',
    priority: 'P3',
    dueDate: '',
    tags: ''
  };

  teams = ['all', 'Dev Frontend', 'Dev Backend', 'Design UI/UX', 'QA Testing', 'DevOps', 'Marketing'];
  
  statuses = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'completed', label: 'Terminé' },
    { value: 'in-progress', label: 'En cours' },
    { value: 'overdue', label: 'En retard' },
    { value: 'todo', label: 'À faire' }
  ];

  // Liste des assignés possibles
  assignees = [
    { name: 'Marie Dubois', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80', team: 'Design UI/UX' },
    { name: 'Jean Martin', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80', team: 'Dev Backend' },
    { name: 'Sophie Leroy', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80', team: 'QA Testing' },
    { name: 'Thomas Rousseau', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80', team: 'DevOps' },
    { name: 'Emma Wilson', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80', team: 'Dev Frontend' },
    { name: 'Lucas Bernard', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80', team: 'Marketing' }
  ];

  tasks: Task[] = [
    {
      id: 1,
      title: 'Révision du design UI principale',
      description: 'Mettre à jour l\'interface utilisateur selon les nouvelles spécifications',
      assignee: 'Marie Dubois',
      assigneeAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80',
      team: 'Design UI/UX',
      status: 'completed',
      priority: 'P1',
      dueDate: new Date('2024-08-15'),
      progress: 100,
      tags: ['UI', 'Design', 'Urgent']
    },
    {
      id: 2,
      title: 'Intégration API paiement',
      description: 'Développer l\'intégration avec le système de paiement Stripe',
      assignee: 'Jean Martin',
      assigneeAvatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80',
      team: 'Dev Backend',
      status: 'in-progress',
      priority: 'P2',
      dueDate: new Date('2024-08-20'),
      progress: 65,
      tags: ['API', 'Backend', 'Paiement']
    },
    {
      id: 3,
      title: 'Tests automatisés mobile',
      description: 'Créer une suite de tests pour l\'application mobile',
      assignee: 'Sophie Leroy',
      assigneeAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80',
      team: 'QA Testing',
      status: 'overdue',
      priority: 'P1',
      dueDate: new Date('2024-08-05'),
      progress: 30,
      tags: ['Testing', 'Mobile', 'Automation']
    },
    {
      id: 4,
      title: 'Optimisation performances',
      description: 'Améliorer les temps de chargement de l\'application',
      assignee: 'Thomas Rousseau',
      assigneeAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80',
      team: 'DevOps',
      status: 'todo',
      priority: 'P3',
      dueDate: new Date('2024-08-25'),
      progress: 0,
      tags: ['Performance', 'DevOps']
    },
    {
      id: 5,
      title: 'Composants réutilisables',
      description: 'Développer une bibliothèque de composants Angular',
      assignee: 'Emma Wilson',
      assigneeAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80',
      team: 'Dev Frontend',
      status: 'in-progress',
      priority: 'P2',
      dueDate: new Date('2024-08-18'),
      progress: 45,
      tags: ['Components', 'Angular', 'Frontend']
    },
    {
      id: 6,
      title: 'Campagne email marketing',
      description: 'Créer et lancer une campagne email pour les nouveaux utilisateurs',
      assignee: 'Lucas Bernard',
      assigneeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80',
      team: 'Marketing',
      status: 'in-progress',
      priority: 'P4',
      dueDate: new Date('2024-08-30'),
      progress: 80,
      tags: ['Marketing', 'Email', 'Campaign']
    }
  ];

  filteredTasks: Task[] = [];

  ngOnInit() {
    this.filteredTasks = this.tasks;
  }

  filterTasks() {
    this.filteredTasks = this.tasks.filter(task => {
      const matchesTeam = this.selectedTeam === 'all' || task.team === this.selectedTeam;
      const matchesStatus = this.selectedStatus === 'all' || task.status === this.selectedStatus;
      const matchesSearch = !this.searchTerm || 
        task.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        task.assignee.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesTeam && matchesStatus && matchesSearch;
    });
  }

  // Méthodes pour le modal
  openNewTaskModal() {
    this.showNewTaskModal = true;
    // Réinitialiser le formulaire
    this.newTask = {
      title: '',
      description: '',
      assignee: '',
      team: '',
      priority: 'P3',
      dueDate: '',
      tags: ''
    };
  }

  closeNewTaskModal() {
    this.showNewTaskModal = false;
  }

  createTask() {
    if (!this.newTask.title || !this.newTask.assignee || !this.newTask.team || !this.newTask.dueDate) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    // Trouver l'avatar de l'assigné
    const assignee = this.assignees.find(a => a.name === this.newTask.assignee);
    
    // Créer la nouvelle tâche
    const task: Task = {
      id: Math.max(...this.tasks.map(t => t.id)) + 1,
      title: this.newTask.title,
      description: this.newTask.description,
      assignee: this.newTask.assignee,
      assigneeAvatar: assignee?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=40&h=40&q=80',
      team: this.newTask.team,
      status: 'todo',
      priority: this.newTask.priority,
      dueDate: new Date(this.newTask.dueDate),
      progress: 0,
      tags: this.newTask.tags ? this.newTask.tags.split(',').map(tag => tag.trim()) : []
    };

    // Ajouter la tâche à la liste
    this.tasks.unshift(task);
    this.filterTasks();
    this.closeNewTaskModal();
  }

  // Filtrer les assignés par équipe
  getAssigneesByTeam(): any[] {
    if (!this.newTask.team || this.newTask.team === '') {
      return this.assignees;
    }
    return this.assignees.filter(a => a.team === this.newTask.team);
  }

  getStatusIcon(status: string): string {
    switch(status) {
      case 'completed': return '✅';
      case 'in-progress': return '🔄';
      case 'overdue': return '⏰';
      case 'todo': return '📋';
      default: return '📋';
    }
  }

  getStatusLabel(status: string): string {
    switch(status) {
      case 'completed': return 'Terminé';
      case 'in-progress': return 'En cours';
      case 'overdue': return 'En retard';
      case 'todo': return 'À faire';
      default: return 'Inconnu';
    }
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'overdue': return 'bg-red-100 text-red-800 border-red-200';
      case 'todo': return 'bg-neutral-100 text-neutral-800 border-neutral-200';
      default: return 'bg-neutral-100 text-neutral-800 border-neutral-200';
    }
  }

  getPriorityIcon(priority: string): string {
    switch(priority) {
      case 'P1': return '🔴';
      case 'P2': return '🟠';
      case 'P3': return '🟡';
      case 'P4': return '🟢';
      default: return '🟢';
    }
  }

  getPriorityColor(priority: string): string {
    switch(priority) {
      case 'P1': return 'bg-red-100 text-red-800 border-red-200';
      case 'P2': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'P3': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'P4': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  }

  getDueDateColor(dueDate: Date): string {
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'text-red-600'; // Dépassé
    if (diffDays <= 2) return 'text-orange-600'; // Proche
    return 'text-green-600'; // Dans les temps
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('fr-FR', { 
      day: 'numeric', 
      month: 'short',
      year: 'numeric'
    }).format(date);
  }

  updateTaskStatus(taskId: number, newStatus: string) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = newStatus as any;
      if (newStatus === 'completed') {
        task.progress = 100;
      }
      this.filterTasks();
    }
  }

  toggleViewMode() {
    this.viewMode = this.viewMode === 'grid' ? 'list' : 'grid';
  }

  // Méthodes pour les statistiques
  getTaskCountByStatus(status: string): number {
    return this.filteredTasks.filter(task => task.status === status).length;
  }

  getTaskPercentage(status: string): number {
    if (this.filteredTasks.length === 0) return 0;
    const count = this.getTaskCountByStatus(status);
    return Math.round((count / this.filteredTasks.length) * 100);
  }
}