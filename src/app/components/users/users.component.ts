import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {

  users$!: any;
  loading$!: any;
  total$!: Observable<number>;

  totalRecords = 0;

  page = 1;
  pageSize = 10;
  search = '';
  isActive: boolean | null = null;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.users$ = this.userService.users$;
    this.loading$ = this.userService.loading$;
    this.total$ = this.userService.total$;
    this.total$.subscribe(value => {
      this.totalRecords = value;
    });
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers({
      page: this.page,
      pageSize: this.pageSize,
      search: this.search || null,
      isActive: this.isActive
    });
  }

  nextPage() {
    this.page++;
    this.loadUsers();
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.loadUsers();
    }
  }

  applyFilter() {
    this.page = 1;
    this.loadUsers();
  }

}
