import { Component} from '@angular/core';
import { DataService } from '../services/data.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-delete',
  templateUrl: './delete.component.html',
  styleUrls: ['./delete.component.css']
})
export class DeleteComponent {
  userId: number = 0;
  user: any = null;
  loading: boolean = false;
  deleting: boolean = false;

  constructor(
    private dataService: DataService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userId = +this.route.snapshot.paramMap.get('id')!;
    this.loadUserDetails();
  }

  loadUserDetails(): void {
    this.loading = true;
    this.dataService.getUserById(this.userId).subscribe({
      next: (user) => {
        this.user = user;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading user:', error);
        alert('User not found!');
        this.loading = false;
        this.router.navigate(['/']);
      }
    });
  }

  confirmDelete(): void {
    if (confirm(`Are you sure you want to delete user: ${this.user.name}?`)) {
      this.deleteUser();
    }
  }

  deleteUser(): void {
    this.deleting = true;
    this.dataService.deleteUser(this.userId).subscribe({
      next: (response) => {
        alert('User deleted successfully!');
        console.log('User deleted:', response);
        this.deleting = false;
        
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error deleting user:', error);
        alert('Failed to delete user');
        this.deleting = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}