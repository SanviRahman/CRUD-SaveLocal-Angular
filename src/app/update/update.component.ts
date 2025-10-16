import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent implements OnInit {
  id: number = 0;
  name: string = '';
  email: string = '';
  phone: string = '';
  loading: boolean = false;

  constructor(
    private userService: DataService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = +this.route.snapshot.paramMap.get('id')!;
    this.loadUserData();
  }

  loadUserData(): void {
    this.loading = true;
    this.userService.getUserById(this.id).subscribe({
      next: (user) => {
        this.name = user.name;
        this.email = user.email;
        this.phone = user.phone || '';
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading user:', error);
        alert('Error loading user data');
        this.loading = false;
        this.router.navigate(['/']);
      }
    });
  }

  onSubmit(form: NgForm) {
    if (form.invalid) {
      alert('Form is Invalid');
      return;
    }

    const userData = { 
      name: this.name, 
      email: this.email,
      phone: this.phone
    };

    this.loading = true;
    this.userService.updateUser(this.id, userData).subscribe({
      next: (response) => {
        alert('User Updated Successfully');
        console.log('User Updated:', response);
        this.loading = false;
        
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error updating user:', error);
        alert('Failed to update user');
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}