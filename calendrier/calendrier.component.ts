import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from "../sidebar/sidebar.component";

interface Meeting {
  id: string;
  title: string;
  type: 'daily' | 'sprint' | 'retrospective' | 'review' | 'one_on_one' | 'team';
  date: string;
  startTime: string;
  duration: number;
  participants: string[];
  description: string;
  recurrence: 'none' | 'daily' | 'weekly' | 'biweekly' | 'monthly';
  endRecurrence?: string;
  createdBy: string;
}

interface Member {
  id: string;
  name: string;
  team: string;
  avatar: string;
}

interface WeekDay {
  name: string;
  date: string;
}

interface MonthDay {
  day: number;
  fullDate: string;
  isCurrentMonth: boolean;
  isToday: boolean;
}

interface NewMeeting {
  title: string;
  type: string;
  date: string;
  startTime: string;
  duration: number;
  participants: string[];
  description: string;
  recurrence: string;
  endRecurrence: string;
}

@Component({
  selector: 'app-calendrier',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './calendrier.component.html',
  styleUrls: ['./calendrier.component.css']
})
export class CalendrierComponent {
  viewMode: 'calendar' | 'form' = 'calendar';
  calendarView: 'week' | 'month' = 'week';
  currentDate = new Date();

  newMeeting: NewMeeting = {
    title: '',
    type: '',
    date: '',
    startTime: '',
    duration: 30,
    participants: [],
    description: '',
    recurrence: 'none',
    endRecurrence: ''
  };

  members: Member[] = [
    { id: '1', name: 'Marie Dubois', team: 'Design UI/UX', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612-8500' },
    { id: '2', name: 'Jean Martin', team: 'Dev Backend', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e' },
    { id: '3', name: 'Sophie Leroy', team: 'QA Testing', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80' },
    { id: '4', name: 'Thomas Rousseau', team: 'DevOps', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e' },
    { id: '5', name: 'Emma Wilson', team: 'Dev Frontend', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb' }
  ];

  meetings: Meeting[] = [
    {
      id: '1',
      title: 'Daily Standup - Design',
      type: 'daily',
      date: '2024-08-09',
      startTime: '09:00',
      duration: 15,
      participants: ['1', '5'],
      description: 'Point quotidien sur l\'avancement des tâches design',
      recurrence: 'daily',
      endRecurrence: '2024-12-31',
      createdBy: 'admin'
    },
    {
      id: '2',
      title: 'Sprint Planning',
      type: 'sprint',
      date: '2024-08-12',
      startTime: '14:00',
      duration: 120,
      participants: ['1', '2', '3', '4', '5'],
      description: 'Planification du sprint 15',
      recurrence: 'biweekly',
      createdBy: 'admin'
    },
    {
      id: '3',
      title: 'Review Backend',
      type: 'review',
      date: '2024-08-09',
      startTime: '11:00',
      duration: 60,
      participants: ['2', '4'],
      description: 'Revue du code backend et architecture',
      recurrence: 'weekly',
      createdBy: 'admin'
    }
  ];

  timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
    '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  weekDays: WeekDay[] = [];
  monthDays: MonthDay[] = [];

  constructor() {
    this.generateWeekDays();
    this.generateMonthDays();
  }

  toggleViewMode() {
    this.viewMode = this.viewMode === 'calendar' ? 'form' : 'calendar';
  }

  setView(view: 'week' | 'month') {
    this.calendarView = view;
    if (view === 'week') {
      this.generateWeekDays();
    } else {
      this.generateMonthDays();
    }
  }

  previousWeek() {
    this.currentDate.setDate(this.currentDate.getDate() - 7);
    if (this.calendarView === 'week') {
      this.generateWeekDays();
    } else {
      this.currentDate.setMonth(this.currentDate.getMonth() - 1);
      this.generateMonthDays();
    }
  }

  nextWeek() {
    this.currentDate.setDate(this.currentDate.getDate() + 7);
    if (this.calendarView === 'week') {
      this.generateWeekDays();
    } else {
      this.currentDate.setMonth(this.currentDate.getMonth() + 1);
      this.generateMonthDays();
    }
  }

  generateWeekDays() {
    const startOfWeek = new Date(this.currentDate);
    startOfWeek.setDate(this.currentDate.getDate() - this.currentDate.getDay() + 1);
    
    this.weekDays = [];
    const dayNames = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      
      this.weekDays.push({
        name: dayNames[i],
        date: day.toISOString().split('T')[0]
      });
    }
  }

  generateMonthDays() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startCalendar = new Date(firstDay);
    startCalendar.setDate(firstDay.getDate() - firstDay.getDay() + 1);
    
    this.monthDays = [];
    const today = new Date().toISOString().split('T')[0];
    
    for (let i = 0; i < 42; i++) {
      const day = new Date(startCalendar);
      day.setDate(startCalendar.getDate() + i);
      
      this.monthDays.push({
        day: day.getDate(),
        fullDate: day.toISOString().split('T')[0],
        isCurrentMonth: day.getMonth() === month,
        isToday: day.toISOString().split('T')[0] === today
      });
    }
  }

  getCurrentWeekText(): string {
    const startOfWeek = new Date(this.currentDate);
    startOfWeek.setDate(this.currentDate.getDate() - this.currentDate.getDay() + 1);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    if (this.calendarView === 'month') {
      return startOfWeek.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
    }
    
    return `${startOfWeek.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })} - ${endOfWeek.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}`;
  }

  toggleParticipant(memberId: string, event: any) {
    if (event.target.checked) {
      this.newMeeting.participants.push(memberId);
    } else {
      this.newMeeting.participants = this.newMeeting.participants.filter(id => id !== memberId);
    }
  }

  saveMeeting() {
    if (this.newMeeting.title && this.newMeeting.type && this.newMeeting.date && this.newMeeting.startTime) {
      const meeting: Meeting = {
        id: Date.now().toString(),
        title: this.newMeeting.title,
        type: this.newMeeting.type as any,
        date: this.newMeeting.date,
        startTime: this.newMeeting.startTime,
        duration: this.newMeeting.duration,
        participants: [...this.newMeeting.participants],
        description: this.newMeeting.description,
        recurrence: this.newMeeting.recurrence as any,
        endRecurrence: this.newMeeting.endRecurrence,
        createdBy: 'admin'
      };

      this.meetings.push(meeting);
      this.resetForm();
      this.viewMode = 'calendar';
    }
  }

  resetForm() {
    this.newMeeting = {
      title: '',
      type: '',
      date: '',
      startTime: '',
      duration: 30,
      participants: [],
      description: '',
      recurrence: 'none',
      endRecurrence: ''
    };
  }

  getWeeklyMeetings(): number {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    return this.meetings.filter(meeting => {
      const meetingDate = new Date(meeting.date);
      return meetingDate >= weekStart && meetingDate <= weekEnd;
    }).length;
  }

  getParticipationRate(): number {
    // Calcul simplifié du taux de participation
    return 87;
  }

  getDailyMeetings(): number {
    return this.meetings.filter(m => m.type === 'daily').length;
  }

  getUpcomingMeetings(): number {
    const today = new Date().toISOString().split('T')[0];
    return this.meetings.filter(m => m.date >= today).length;
  }

  getTodayMeetings(): Meeting[] {
    const today = new Date().toISOString().split('T')[0];
    return this.meetings.filter(m => m.date === today);
  }

  getMeetingsForDay(date: string): Meeting[] {
    return this.meetings.filter(m => m.date === date);
  }

  getMeetingsForDayAndHour(date: string, hour: string): Meeting[] {
    return this.meetings.filter(m => 
      m.date === date && m.startTime.startsWith(hour.substring(0, 2))
    );
  }

  getUpcomingMeetingsList(): Meeting[] {
    const today = new Date().toISOString().split('T')[0];
    return this.meetings
      .filter(m => m.date >= today)
      .sort((a, b) => {
        if (a.date === b.date) {
          return a.startTime.localeCompare(b.startTime);
        }
        return a.date.localeCompare(b.date);
      })
      .slice(0, 5);
  }

  getMeetingTypeBadge(type: string): string {
    switch (type) {
      case 'daily': return 'bg-blue-500/20 text-blue-300';
      case 'sprint': return 'bg-purple-500/20 text-purple-300';
      case 'retrospective': return 'bg-green-500/20 text-green-300';
      case 'review': return 'bg-orange-500/20 text-orange-300';
      case 'one_on_one': return 'bg-pink-500/20 text-pink-300';
      case 'team': return 'bg-indigo-500/20 text-indigo-300';
      default: return 'bg-neutral-500/20 text-neutral-300';
    }
  }

  getMeetingTypeLabel(type: string): string {
    switch (type) {
      case 'daily': return 'Daily';
      case 'sprint': return 'Sprint';
      case 'retrospective': return 'Rétro';
      case 'review': return 'Review';
      case 'one_on_one': return '1-on-1';
      case 'team': return 'Équipe';
      default: return 'Réunion';
    }
  }

  getMeetingColor(type: string): string {
    switch (type) {
      case 'daily': return 'bg-blue-100 text-blue-700 border-l-4 border-blue-400';
      case 'sprint': return 'bg-purple-100 text-purple-700 border-l-4 border-purple-400';
      case 'retrospective': return 'bg-green-100 text-green-700 border-l-4 border-green-400';
      case 'review': return 'bg-orange-100 text-orange-700 border-l-4 border-orange-400';
      case 'one_on_one': return 'bg-pink-100 text-pink-700 border-l-4 border-pink-400';
      case 'team': return 'bg-indigo-100 text-indigo-700 border-l-4 border-indigo-400';
      default: return 'bg-neutral-100 text-neutral-700 border-l-4 border-neutral-400';
    }
  }

  getMeetingDotColor(type: string): string {
    switch (type) {
      case 'daily': return 'bg-blue-500';
      case 'sprint': return 'bg-purple-500';
      case 'retrospective': return 'bg-green-500';
      case 'review': return 'bg-orange-500';
      case 'one_on_one': return 'bg-pink-500';
      case 'team': return 'bg-indigo-500';
      default: return 'bg-neutral-500';
    }
  }

  getEndTime(startTime: string, duration: number): string {
    const [hours, minutes] = startTime.split(':').map(Number);
    const endMinutes = minutes + duration;
    const endHours = hours + Math.floor(endMinutes / 60);
    const finalMinutes = endMinutes % 60;
    
    return `${endHours.toString().padStart(2, '0')}:${finalMinutes.toString().padStart(2, '0')}`;
  }

  getParticipantAvatar(participantId: string): string {
    const member = this.members.find(m => m.id === participantId);
    return member?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e';
  }

  formatDateTime(date: string, time: string): string {
    const meetingDate = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    if (date === today.toISOString().split('T')[0]) {
      return `Aujourd'hui ${time}`;
    } else if (date === tomorrow.toISOString().split('T')[0]) {
      return `Demain ${time}`;
    } else {
      return `${meetingDate.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })} ${time}`;
    }
  }

  viewMeeting(meeting: Meeting) {
    console.log('Voir détails réunion:', meeting);
  }

  editMeeting(meetingId: string) {
    console.log('Modifier réunion:', meetingId);
  }

  deleteMeeting(meetingId: string) {
    this.meetings = this.meetings.filter(m => m.id !== meetingId);
  }

  exportCalendar() {
    console.log('Exporter calendrier');
  }
}