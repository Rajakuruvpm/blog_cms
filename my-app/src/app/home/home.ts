import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Page } from '../services/page';


@Component({
  selector: 'app-home',
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  constructor(private service: Page) {}

  user: any = {
    title: '',
    content: '',
    author: '',
    publishDate: '',
    category: '',
    status: 'draft'
  };

  users: any[] = [];
  isEdit = false;

  ngOnInit() {
    this.getPosts();
  }

  
  getPosts() {
    this.service.getAll().subscribe((res: any) => {
      this.users = res;
    });
  }

  
  onSubmit() {
    if (this.isEdit) {
      this.service.update(this.user).subscribe((res: any) => {

        const index = this.users.findIndex(u => u._id === res._id);
        this.users[index] = res;

        this.isEdit = false;
        this.resetForm();
      });

    } else {
      this.service.create(this.user).subscribe((res: any) => {
        this.users.push(res);
        this.resetForm();
      });
    }
  }

  
  onEdit(post: any) {
    this.user = { ...post };
    this.isEdit = true;
  }


  onDelete(id: any) {
  console.log("Deleting:", id);

  this.service.delete(id).subscribe({
    next: () => {
    
      this.users = this.users.filter((u: any) => u._id !== id);
    },
    error: (err) => {
      console.error("Delete error:", err);
    }
  });
}

  
  resetForm() {
    this.user = {
      title: '',
      content: '',
      author: '',
      publishDate: '',
      category: '',
      status: 'draft'
    };
  }
}