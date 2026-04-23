
import { User } from '../types';

const STORAGE_KEY = 'pq_engineers';

const DEFAULT_ENGINEERS: User[] = [
  {
    id: 'admin-mukesh',
    name: 'Mukesh Kumar',
    email: 'mukesh@kudammcorp.in',
    password: '123456',
    role: 'ADMIN',
    designation: 'Director',
    isActive: true,
    createdAt: new Date().toISOString(),
    mobile: '9820011223'
  },
  {
    id: 'admin-varsha',
    name: 'Varsha Tiwari',
    email: 'varsha.tiwari@kudammcorp.in',
    password: '123456',
    role: 'ADMIN',
    designation: 'Sales & Technical Head',
    isActive: true,
    createdAt: new Date().toISOString(),
    mobile: '9810011223'
  },
  {
    id: 'user-3',
    name: 'Rahul Sharma',
    email: 'rahul@kudammcorp.in',
    password: '123456',
    role: 'ENGINEER',
    designation: 'Sales Engineer',
    isActive: true,
    createdAt: new Date().toISOString(),
    mobile: '9988776655'
  },
  {
    id: 'user-4',
    name: 'Priya Kapoor',
    email: 'priya@kudammcorp.in',
    password: '123456',
    role: 'ENGINEER',
    designation: 'Power Quality Engineer',
    isActive: true,
    createdAt: new Date().toISOString(),
    mobile: '9766554433'
  }
];

export const engineerService = {
  getEngineers(): User[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ENGINEERS));
      return DEFAULT_ENGINEERS;
    }
    const engineers: User[] = JSON.parse(stored);
    
    // Check if we need to force reset admins to match the request
    const adminCount = engineers.filter(u => u.role === 'ADMIN').length;
    const hasMukesh = engineers.some(u => u.email === 'mukesh@kudammcorp.in' && u.role === 'ADMIN');
    const hasVarsha = engineers.some(u => u.email === 'varsha.tiwari@kudammcorp.in' && u.role === 'ADMIN');
    
    if (adminCount !== 2 || !hasMukesh || !hasVarsha) {
      // If the admin setup is "dirty", we reset to default for admins
      // But we keep engineers to avoid data loss for the user
      const nonAdmins = engineers.filter(u => u.role !== 'ADMIN');
      const defaultAdmins = DEFAULT_ENGINEERS.filter(u => u.role === 'ADMIN');
      const resetList = [...defaultAdmins, ...nonAdmins];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resetList));
      return resetList;
    }
    
    return engineers;
  },

  saveEngineers(engineers: User[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(engineers));
  },

  addEngineer(engineer: Omit<User, 'id' | 'createdAt'>): User {
    const engineers = this.getEngineers();
    const newEngineer: User = {
      ...engineer,
      id: `eng-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    };
    engineers.push(newEngineer);
    this.saveEngineers(engineers);
    return newEngineer;
  },

  updateEngineer(id: string, updates: Partial<User>): User {
    const engineers = this.getEngineers();
    const index = engineers.findIndex(e => e.id === id);
    if (index === -1) throw new Error('Engineer not found');
    
    engineers[index] = { ...engineers[index], ...updates };
    this.saveEngineers(engineers);
    return engineers[index];
  },

  getEngineerById(id: string): User | undefined {
    return this.getEngineers().find(e => e.id === id);
  }
};
