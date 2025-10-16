import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, forkJoin } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';
  private localStorageKey = 'usersData';

  constructor(private http: HttpClient) { }

  // Initialize - API data gulu local storage e load korbe
  private initializeData(): Observable<any[]> {
    return new Observable(observer => {
      const localData = this.getLocalUsers();
      
      
      if (localData.length === 0) {
        this.http.get<any[]>(this.apiUrl).subscribe({
          next: (apiUsers) => {
            const usersWithLocalFlag = apiUsers.map(user => ({
              ...user,
              isLocal: false 
            }));
            localStorage.setItem(this.localStorageKey, JSON.stringify(usersWithLocalFlag));
            observer.next(usersWithLocalFlag);
            observer.complete();
          },
          error: (error) => {
            console.error('Error initializing data:', error);
            observer.next([]);
            observer.complete();
          }
        });
      } else {
        observer.next(localData);
        observer.complete();
      }
    });
  }

  // Get All Users
  getUsers(): Observable<any[]> {
    return this.initializeData().pipe(
      switchMap((initialData) => {
        return of(initialData);
      })
    );
  }

  // Create User
  createUser(user: any): Observable<any> {
    const newUser = {
      id: this.generateId(),
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      username: user.username || '',
      website: user.website || '',
      isLocal: true // Mark as locally created
    };

    return this.getUsers().pipe(
      map(users => {
        const updatedUsers = [...users, newUser];
        localStorage.setItem(this.localStorageKey, JSON.stringify(updatedUsers));
        return newUser;
      })
    );
  }

  // Update User - sob user er jonno kaj korbe
  updateUser(id: number, user: any): Observable<any> {
    return this.getUsers().pipe(
      map(users => {
        const userIndex = users.findIndex(u => u.id === id);
        
        if (userIndex > -1) {
          // Existing user update korbo
          const updatedUser = { 
            ...users[userIndex], 
            ...user,
            // ID change korbo na
            id: users[userIndex].id
          };
          
          users[userIndex] = updatedUser;
          localStorage.setItem(this.localStorageKey, JSON.stringify(users));
          return updatedUser;
        } else {
          throw new Error('User not found');
        }
      })
    );
  }

  // Delete User - sob user er jonno kaj korbe
  deleteUser(id: number): Observable<any> {
    return this.getUsers().pipe(
      map(users => {
        const userIndex = users.findIndex(u => u.id === id);
        
        if (userIndex > -1) {
          // User remove korbo
          const deletedUser = users[userIndex];
          users.splice(userIndex, 1);
          localStorage.setItem(this.localStorageKey, JSON.stringify(users));
          return { success: true, deletedUser };
        } else {
          throw new Error('User not found');
        }
      })
    );
  }

  // Get Single User by ID
  getUserById(id: number): Observable<any> {
    return this.getUsers().pipe(
      map(users => {
        const user = users.find(u => u.id === id);
        if (!user) {
          throw new Error('User not found');
        }
        return user;
      })
    );
  }

  // Helper methods
  private getLocalUsers(): any[] {
    const data = localStorage.getItem(this.localStorageKey);
    return data ? JSON.parse(data) : [];
  }

  private generateId(): number {
    // High ID generate korbo jate API data er sathe conflict na hoy
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  // Clear local storage (development er jonno)
  clearLocalData(): void {
    localStorage.removeItem(this.localStorageKey);
  }
}