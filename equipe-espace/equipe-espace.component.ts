import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from "../sidebar/sidebar.component";

interface MyTask {
  id: string;
  title: string;
  description: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  status: 'todo' | 'in_progress' | 'completed' | 'blocked';
  dueDate: string;
  assignedDate: string;
  progress: number;
}

interface MyRole {
  title: string;
  department: string;
  mainResponsibilities: string[];
  secondaryResponsibilities: string[];
  objectives: { title: string; progress: number }[];
}

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'busy' | 'away';
}

interface MyTeam {
  name: string;
  description: string;
  icon: string;
  leader: { name: string; avatar: string };
  activeMembers: number;
  totalMembers: number;
  performance: number;
  members: TeamMember[];
}

interface TeamMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
}

interface HelpRequest {
  id: string;
  subject: string;
  description: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'assigned' | 'in_progress' | 'resolved';
  date: string;
  assignedTo?: string;
}

interface TodayEvent {
  id: string;
  title: string;
  description: string;
  time: string;
  participants: string[];
}

interface WeeklyStats {
  totalHours: number;
  averageDaily: number;
  overtime: number;
}

interface PersonalStats {
  completedTasks: number;
  avgTimePerTask: number;
  deadlineSuccess: number;
  qualityScore: number;
}

interface RequiredSkill {
  name: string;
  currentLevel: number;
  requiredLevel: number;
}

interface TodayWorkTime {
  arrival?: string;
  lunchBreak?: string;
  lunchReturn?: string;
  departure?: string;
}

interface TimeEntry {
  type: string;
  time: string;
}

interface NewHelpRequest {
  subject: string;
  urgency: string;
  description: string;
}

@Component({
  selector: 'app-equipe-espace',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './equipe-espace.component.html',
  styleUrls: ['./equipe-espace.component.css']
})
export class EquipeEspaceComponent {
  currentUserId = 'current_user';
  showQuickActions = false;
  showTimeModal = false;
  showHelpModal = false;
  newMessage = '';

  timeEntry: TimeEntry = {
    type: 'arrival',
    time: ''
  };

  helpRequest: NewHelpRequest = {
    subject: '',
    urgency: 'medium',
    description: ''
  };

  myRole: MyRole = {
    title: 'Développeur Frontend Senior',
    department: 'Développement',
    mainResponsibilities: [
      'Développement d\'interfaces utilisateur React/Angular',
      'Optimisation des performances frontend',
      'Code review et mentorat junior',
      'Intégration avec les APIs backend'
    ],
    secondaryResponsibilities: [
      'Participation aux décisions techniques',
      'Documentation technique',
      'Veille technologique',
      'Support utilisateur niveau 2'
    ],
    objectives: [
      { title: 'Migrer vers Angular 17', progress: 75 },
      { title: 'Améliorer les performances de 20%', progress: 60 },
      { title: 'Former 2 développeurs junior', progress: 40 },
      { title: 'Implémenter les tests E2E', progress: 85 }
    ]
  };

  myTeam: MyTeam = {
    name: 'Équipe Frontend',
    description: 'Développement des interfaces utilisateur',
    icon: '💻',
    leader: {
      name: 'Alexandre Durand',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d'
    },
    activeMembers: 5,
    totalMembers: 6,
    performance: 88,
    members: [
      { id: '1', name: 'Marie Dubois', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612-8500', status: 'online' },
      { id: '2', name: 'Emma Wilson', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb', status: 'busy' },
      { id: '3', name: 'Lucas Martin', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e', status: 'online' },
      { id: '4', name: 'Sophie Chen', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80', status: 'away' },
      { id: '5', name: 'Thomas Leroy', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e', status: 'online' }
    ]
  };

  myTasks: MyTask[] = [
    {
      id: '1',
      title: 'Refactoring composants UI',
      description: 'Optimiser les composants partagés pour de meilleures performances',
      priority: 'P2',
      status: 'in_progress',
      dueDate: '2024-08-15',
      assignedDate: '2024-08-05',
      progress: 65
    },
    {
      id: '2',
      title: 'Tests unitaires dashboard',
      description: 'Écrire les tests pour les nouveaux composants du dashboard',
      priority: 'P3',
      status: 'todo',
      dueDate: '2024-08-20',
      assignedDate: '2024-08-08',
      progress: 0
    },
    {
      id: '3',
      title: 'Migration Angular 17',
      description: 'Migrer l\'application vers la dernière version d\'Angular',
      priority: 'P1',
      status: 'in_progress',
      dueDate: '2024-08-12',
      assignedDate: '2024-08-01',
      progress: 80
    }
  ];

  todayWorkTime: TodayWorkTime = {
    arrival: '08:30',
    lunchBreak: '12:15',
    lunchReturn: '13:00'
  };

  weeklyStats: WeeklyStats = {
    totalHours: 38.5,
    averageDaily: 7.7,
    overtime: 2.5
  };

  personalStats: PersonalStats = {
    completedTasks: 12,
    avgTimePerTask: 4.2,
    deadlineSuccess: 89,
    qualityScore: 4.3
  };

  requiredSkills: RequiredSkill[] = [
    { name: 'Angular/React', currentLevel: 5, requiredLevel: 4 },
    { name: 'TypeScript', currentLevel: 4, requiredLevel: 4 },
    { name: 'Testing', currentLevel: 3, requiredLevel: 4 },
    { name: 'CSS/Tailwind', currentLevel: 5, requiredLevel: 3 }
  ];

  teamMessages: TeamMessage[] = [
    {
      id: '1',
      senderId: '1',
      senderName: 'Marie Dubois',
      senderAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612-8500',
      content: 'Salut équipe ! Quelqu\'un peut me faire un retour sur les maquettes ?',
      timestamp: '2024-08-09T09:30:00'
    },
    {
      id: '2',
      senderId: 'current_user',
      senderName: 'Moi',
      senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
      content: 'Oui Marie, je regarde ça dans l\'après-midi !',
      timestamp: '2024-08-09T09:45:00'
    },
    {
      id: '3',
      senderId: '3',
      senderName: 'Lucas Martin',
      senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      content: 'Daily meeting à 14h aujourd\'hui, n\'oubliez pas !',
      timestamp: '2024-08-09T10:15:00'
    }
  ];

  helpRequests: HelpRequest[] = [
    {
      id: '1',
      subject: 'Problème avec l\'API authentification',
      description: 'Erreur 401 lors de la connexion utilisateur',
      urgency: 'high',
      status: 'in_progress',
      date: '2024-08-08',
      assignedTo: 'Alexandre Durand'
    },
    {
      id: '2',
      subject: 'Question sur les bonnes pratiques',
      description: 'Quelle est la meilleure approche pour gérer l\'état global ?',
      urgency: 'low',
      status: 'resolved',
      date: '2024-08-05',
      assignedTo: 'Alexandre Durand'
    }
  ];

  todayEvents: TodayEvent[] = [
    {
      id: '1',
      title: 'Daily Standup',
      description: 'Point quotidien équipe frontend',
      time: '09:00',
      participants: ['1', '2', '3', '4', '5']
    },
    {
      id: '2',
      title: 'Code Review',
      description: 'Revue du code de migration',
      time: '14:00',
      participants: ['1', '3']
    },
    {
      id: '3',
      title: 'Formation Angular',
      description: 'Session de formation sur les nouvelles features',
      time: '16:00',
      participants: ['2', '4', '5']
    }
  ];
Math: any;

  toggleQuickActions() {
    this.showQuickActions = !this.showQuickActions;
  }

  requestHelp() {
    this.showHelpModal = true;
  }

  getMyTasksCount(): number {
    return this.myTasks.filter(t => t.status !== 'completed').length;
  }

  getProductivityScore(): number {
    const completedTasks = this.myTasks.filter(t => t.status === 'completed').length;
    return Math.round((completedTasks / this.myTasks.length) * 100);
  }

  getDailyHours(): number {
    return 7.5;
  }

  getDeadlineSuccess(): number {
    return 89;
  }

  toggleTaskStatus(taskId: string) {
    const task = this.myTasks.find(t => t.id === taskId);
    if (task) {
      task.status = task.status === 'completed' ? 'in_progress' : 'completed';
      task.progress = task.status === 'completed' ? 100 : task.progress;
    }
  }

  getPriorityBadge(priority: string): string {
    switch (priority) {
      case 'P1': return 'bg-red-100 text-red-700 border border-red-200';
      case 'P2': return 'bg-orange-100 text-orange-700 border border-orange-200';
      case 'P3': return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      case 'P4': return 'bg-green-100 text-green-700 border border-green-200';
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

  getDateColor(dueDate: string): string {
    const today = new Date();
    const due = new Date(dueDate);
    const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'text-red-600';
    if (diffDays <= 3) return 'text-orange-600';
    return 'text-neutral-600';
  }

  getTaskStatusColor(status: string): string {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in_progress': return 'bg-blue-500';
      case 'blocked': return 'bg-red-500';
      case 'todo': return 'bg-neutral-400';
      default: return 'bg-neutral-400';
    }
  }

  getTaskStatusLabel(status: string): string {
    switch (status) {
      case 'completed': return 'Terminé';
      case 'in_progress': return 'En cours';
      case 'blocked': return 'Bloqué';
      case 'todo': return 'À faire';
      default: return 'Non défini';
    }
  }

  getTeamPerformanceColor(): string {
    if (this.myTeam.performance >= 85) return 'text-green-600';
    if (this.myTeam.performance >= 70) return 'text-blue-600';
    if (this.myTeam.performance >= 50) return 'text-yellow-600';
    return 'text-red-600';
  }

  getSkillProgressColor(current: number, required: number): string {
    if (current >= required) return 'bg-green-500';
    if (current >= required * 0.8) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  getPersonalStars(): string[] {
    const stars = [];
    const starCount = Math.round(this.personalStats.qualityScore);
    for (let i = 0; i < 5; i++) {
      stars.push(i < starCount ? 'full' : 'empty');
    }
    return stars;
  }

  getHelpStatusBadge(status: string): string {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      case 'assigned': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'in_progress': return 'bg-purple-100 text-purple-700 border border-purple-200';
      case 'resolved': return 'bg-green-100 text-green-700 border border-green-200';
      default: return 'bg-neutral-100 text-neutral-700 border border-neutral-200';
    }
  }

  getHelpStatusLabel(status: string): string {
    switch (status) {
      case 'pending': return 'En attente';
      case 'assigned': return 'Assigné';
      case 'in_progress': return 'En cours';
      case 'resolved': return 'Résolu';
      default: return 'Non défini';
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  formatTime(timestamp: string): string {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getParticipantAvatar(participantId: string): string {
    const member = this.myTeam.members.find(m => m.id === participantId);
    return member?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e';
  }

  // Actions
  markTaskComplete() {
    console.log('Marquer tâche comme terminée');
  }

  updateTaskStatus() {
    console.log('Mettre à jour statut tâche');
  }

  logWorkTime() {
    this.showTimeModal = true;
  }

  openTeamChat() {
    console.log('Ouvrir chat équipe');
  }

  openTimeModal() {
    this.showTimeModal = true;
    this.timeEntry.time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }

  closeTimeModal() {
    this.showTimeModal = false;
    this.timeEntry = { type: 'arrival', time: '' };
  }

  saveTimeEntry() {
    if (this.timeEntry.type && this.timeEntry.time) {
      switch (this.timeEntry.type) {
        case 'arrival':
          this.todayWorkTime.arrival = this.timeEntry.time;
          break;
        case 'lunch_break':
          this.todayWorkTime.lunchBreak = this.timeEntry.time;
          break;
        case 'lunch_return':
          this.todayWorkTime.lunchReturn = this.timeEntry.time;
          break;
        case 'departure':
          this.todayWorkTime.departure = this.timeEntry.time;
          break;
      }
      this.closeTimeModal();
    }
  }

  openHelpModal() {
    this.showHelpModal = true;
  }

  closeHelpModal() {
    this.showHelpModal = false;
    this.helpRequest = { subject: '', urgency: 'medium', description: '' };
  }

  sendHelpRequest() {
    if (this.helpRequest.subject && this.helpRequest.description) {
      const newRequest: HelpRequest = {
        id: Date.now().toString(),
        subject: this.helpRequest.subject,
        description: this.helpRequest.description,
        urgency: this.helpRequest.urgency as any,
        status: 'pending',
        date: new Date().toISOString().split('T')[0]
      };

      this.helpRequests.unshift(newRequest);
      this.closeHelpModal();
    }
  }

  sendMessage() {
    if (this.newMessage.trim()) {
      const message: TeamMessage = {
        id: Date.now().toString(),
        senderId: this.currentUserId,
        senderName: 'Moi',
        senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        content: this.newMessage,
        timestamp: new Date().toISOString()
      };

      this.teamMessages.push(message);
      this.newMessage = '';
    }
  }

  openFullCalendar() {
    console.log('Ouvrir calendrier complet');
  }
}