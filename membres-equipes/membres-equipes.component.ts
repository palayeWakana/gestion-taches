import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from "../sidebar/sidebar.component";

interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: string;
  team: string;
  department: string;
  status: 'available' | 'busy' | 'absent';
  joinDate: Date;
  tasksAssigned: number;
  tasksCompleted: number;
  rating: number;
  skills: string[];
  isTeamLead: boolean;
}

interface Team {
  id: number;
  name: string;
  department: string;
  teamLead: string;
  memberCount: number;
  activeProjects: number;
  completionRate: number;
  members: Member[];
}

@Component({
  selector: 'app-membres-equipes',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './membres-equipes.component.html',
  styleUrls: ['./membres-equipes.component.css']
})
export class MembresEquipesComponent implements OnInit {
  
  viewMode: 'members' | 'teams' = 'members';
  selectedDepartment = 'all';
  selectedStatus = 'all';
  searchTerm = '';

  departments = ['all', 'Développement', 'Design', 'QA', 'DevOps', 'Marketing', 'Management'];
  
  statusOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'available', label: 'Disponible' },
    { value: 'busy', label: 'Occupé' },
    { value: 'absent', label: 'Absent' }
  ];

  members: Member[] = [
    {
      id: 1,
      name: 'Marie Dubois',
      email: 'marie.dubois@company.com',
      phone: '+33 1 23 45 67 89',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      role: 'UI/UX Designer',
      team: 'Design UI/UX',
      department: 'Design',
      status: 'available',
      joinDate: new Date('2023-03-15'),
      tasksAssigned: 15,
      tasksCompleted: 13,
      rating: 4.8,
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      isTeamLead: true
    },
    {
      id: 2,
      name: 'Jean Martin',
      email: 'jean.martin@company.com',
      phone: '+33 1 23 45 67 90',
      avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      role: 'Senior Backend Developer',
      team: 'Dev Backend',
      department: 'Développement',
      status: 'busy',
      joinDate: new Date('2022-08-20'),
      tasksAssigned: 12,
      tasksCompleted: 10,
      rating: 4.6,
      skills: ['Node.js', 'Python', 'Docker', 'PostgreSQL'],
      isTeamLead: true
    },
    {
      id: 3,
      name: 'Sophie Leroy',
      email: 'sophie.leroy@company.com',
      phone: '+33 1 23 45 67 91',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      role: 'QA Engineer',
      team: 'QA Testing',
      department: 'QA',
      status: 'available',
      joinDate: new Date('2023-01-10'),
      tasksAssigned: 18,
      tasksCompleted: 16,
      rating: 4.7,
      skills: ['Selenium', 'Jest', 'Cypress', 'Test Automation'],
      isTeamLead: false
    },
    {
      id: 4,
      name: 'Thomas Rousseau',
      email: 'thomas.rousseau@company.com',
      phone: '+33 1 23 45 67 92',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      role: 'DevOps Engineer',
      team: 'DevOps',
      department: 'DevOps',
      status: 'absent',
      joinDate: new Date('2022-11-05'),
      tasksAssigned: 8,
      tasksCompleted: 7,
      rating: 4.9,
      skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
      isTeamLead: true
    },
    {
      id: 5,
      name: 'Emma Wilson',
      email: 'emma.wilson@company.com',
      phone: '+33 1 23 45 67 93',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      role: 'Frontend Developer',
      team: 'Dev Frontend',
      department: 'Développement',
      status: 'busy',
      joinDate: new Date('2023-05-12'),
      tasksAssigned: 14,
      tasksCompleted: 12,
      rating: 4.5,
      skills: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS'],
      isTeamLead: false
    },
    {
      id: 6,
      name: 'Lucas Bernard',
      email: 'lucas.bernard@company.com',
      phone: '+33 1 23 45 67 94',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      role: 'Marketing Specialist',
      team: 'Marketing',
      department: 'Marketing',
      status: 'available',
      joinDate: new Date('2023-07-08'),
      tasksAssigned: 11,
      tasksCompleted: 9,
      rating: 4.3,
      skills: ['SEO', 'Google Ads', 'Content Marketing', 'Analytics'],
      isTeamLead: false
    }
  ];

  teams: Team[] = [
    {
      id: 1,
      name: 'Design UI/UX',
      department: 'Design',
      teamLead: 'Marie Dubois',
      memberCount: 4,
      activeProjects: 3,
      completionRate: 92,
      members: this.members.filter(m => m.team === 'Design UI/UX')
    },
    {
      id: 2,
      name: 'Dev Backend',
      department: 'Développement',
      teamLead: 'Jean Martin',
      memberCount: 6,
      activeProjects: 5,
      completionRate: 87,
      members: this.members.filter(m => m.team === 'Dev Backend')
    },
    {
      id: 3,
      name: 'Dev Frontend',
      department: 'Développement',
      teamLead: 'Alex Johnson',
      memberCount: 5,
      activeProjects: 4,
      completionRate: 94,
      members: this.members.filter(m => m.team === 'Dev Frontend')
    },
    {
      id: 4,
      name: 'QA Testing',
      department: 'QA',
      teamLead: 'Sarah Chen',
      memberCount: 3,
      activeProjects: 2,
      completionRate: 89,
      members: this.members.filter(m => m.team === 'QA Testing')
    },
    {
      id: 5,
      name: 'DevOps',
      department: 'DevOps',
      teamLead: 'Thomas Rousseau',
      memberCount: 2,
      activeProjects: 3,
      completionRate: 96,
      members: this.members.filter(m => m.team === 'DevOps')
    },
    {
      id: 6,
      name: 'Marketing',
      department: 'Marketing',
      teamLead: 'Lisa Anderson',
      memberCount: 4,
      activeProjects: 6,
      completionRate: 78,
      members: this.members.filter(m => m.team === 'Marketing')
    }
  ];

  filteredMembers: Member[] = [];
  filteredTeams: Team[] = [];

  ngOnInit() {
    this.filteredMembers = this.members;
    this.filteredTeams = this.teams;
  }

  filterData() {
    // Filter members
    this.filteredMembers = this.members.filter(member => {
      const matchesDepartment = this.selectedDepartment === 'all' || member.department === this.selectedDepartment;
      const matchesStatus = this.selectedStatus === 'all' || member.status === this.selectedStatus;
      const matchesSearch = !this.searchTerm || 
        member.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        member.role.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesDepartment && matchesStatus && matchesSearch;
    });

    // Filter teams
    this.filteredTeams = this.teams.filter(team => {
      const matchesDepartment = this.selectedDepartment === 'all' || team.department === this.selectedDepartment;
      const matchesSearch = !this.searchTerm || 
        team.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        team.teamLead.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesDepartment && matchesSearch;
    });
  }

  getStatusIcon(status: string): string {
    switch(status) {
      case 'available': return '🟢';
      case 'busy': return '🟡';
      case 'absent': return '🔴';
      default: return '⚪';
    }
  }

  getStatusLabel(status: string): string {
    switch(status) {
      case 'available': return 'Disponible';
      case 'busy': return 'Occupé';
      case 'absent': return 'Absent';
      default: return 'Inconnu';
    }
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'available': return 'bg-green-100 text-green-800 border-green-200';
      case 'busy': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'absent': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-neutral-100 text-neutral-800 border-neutral-200';
    }
  }

  getCompletionRate(member: Member): number {
    return member.tasksAssigned > 0 ? (member.tasksCompleted / member.tasksAssigned) * 100 : 0;
  }

  getStars(rating: number): string[] {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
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

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('fr-FR', { 
      day: 'numeric', 
      month: 'long',
      year: 'numeric'
    }).format(date);
  }

  toggleViewMode(mode: 'members' | 'teams') {
    this.viewMode = mode;
  }

  updateMemberStatus(memberId: number, newStatus: string) {
    const member = this.members.find(m => m.id === memberId);
    if (member) {
      member.status = newStatus as any;
      this.filterData();
    }
  }
}