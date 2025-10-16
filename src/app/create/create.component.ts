import { Component } from '@angular/core';
import { DataService } from '../services/data.service';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';


@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent {
  name: string = '';
  email: string = '';

  constructor(private dataService: DataService, private router: Router) { }

  onSubmit(form: NgForm) {
    // prevent submit if form invalid
    if (form.invalid) {
      alert('Form is Invalid');
      console.warn('Form Invalid');
      return;
    }

    const user = { name: this.name, email: this.email };
    this.dataService.createUser(user).subscribe({
      next: (res) => {
        console.log('Server response:', res);
        alert('User created ');

        form.resetForm();
        this.name = '';
        this.email = '';

        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      },
      error: (err) => {
        console.error('Error from API:', err);
        alert(' Failed to create user.');
      }
    });
  }
}
