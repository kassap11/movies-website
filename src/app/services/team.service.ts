import { Injectable } from '@angular/core';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  skills: string[];
  social?: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private readonly teamMembers: TeamMember[] = [
    {
      id: 'ahmed-ramzy',
      name: 'Ahmed Ramzy',
      role: 'Frontend Developer & UI/UX Designer',
      description: 'Passionate about creating beautiful and intuitive user interfaces. Specializes in Angular, React, and modern CSS frameworks.',
      skills: ['Angular', 'TypeScript', 'UI/UX Design', 'CSS/SCSS', 'JavaScript'],
      social: {
        github: 'ahmed-ramzy',
        linkedin: 'ahmed-ramzy-dev',
        email: 'ahmed.ramzy@moviess.com'
      }
    },
    {
      id: 'karim-gaafar',
      name: 'Karim Gaafar',
      role: 'Backend Developer & Database Architect',
      description: 'Expert in building scalable backend systems and optimizing database performance. Loves working with Node.js and cloud technologies.',
      skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker'],
      social: {
        github: 'karim-gaafar',
        linkedin: 'karim-gaafar-backend',
        email: 'karim.gaafar@moviess.com'
      }
    },
    {
      id: 'mahmoud-amr',
      name: 'Mahmoud Amr',
      role: 'Full Stack Developer & DevOps Engineer',
      description: 'Versatile developer with expertise in both frontend and backend technologies. Passionate about DevOps and automation.',
      skills: ['React', 'Vue.js', 'Python', 'Docker', 'Kubernetes', 'CI/CD'],
      social: {
        github: 'mahmoud-amr',
        linkedin: 'mahmoud-amr-fullstack',
        email: 'mahmoud.amr@moviess.com'
      }
    },
    {
      id: 'youssef-kassap',
      name: 'Youssef Kassap',
      role: 'Mobile Developer & API Specialist',
      description: 'Specializes in mobile app development and API design. Creates seamless experiences across web and mobile platforms.',
      skills: ['React Native', 'Flutter', 'REST APIs', 'GraphQL', 'Firebase'],
      social: {
        github: 'youssef-kassap',
        linkedin: 'youssef-kassap-mobile',
        email: 'youssef.kassap@moviess.com'
      }
    },
    {
      id: 'youssef-khalil',
      name: 'Youssef Khalil',
      role: 'Lead Developer & Project Manager',
      description: 'Technical lead with strong project management skills. Ensures code quality and team collaboration while delivering exceptional results.',
      skills: ['Project Management', 'Team Leadership', 'Code Review', 'Architecture', 'Agile'],
      social: {
        github: 'youssef-khalil',
        linkedin: 'youssef-khalil-lead',
        email: 'youssef.khalil@moviess.com'
      }
    }
  ];

  getAllTeamMembers(): TeamMember[] {
    return this.teamMembers;
  }

  getTeamMemberById(id: string): TeamMember | undefined {
    return this.teamMembers.find(member => member.id === id);
  }

  getTeamMembersByRole(role: string): TeamMember[] {
    return this.teamMembers.filter(member => 
      member.role.toLowerCase().includes(role.toLowerCase())
    );
  }

  getTeamStats(): {
    totalMembers: number;
    roles: string[];
    skills: string[];
  } {
    const allSkills = this.teamMembers.flatMap(member => member.skills);
    const uniqueSkills = [...new Set(allSkills)];
    const uniqueRoles = [...new Set(this.teamMembers.map(member => member.role))];

    return {
      totalMembers: this.teamMembers.length,
      roles: uniqueRoles,
      skills: uniqueSkills
    };
  }
}
