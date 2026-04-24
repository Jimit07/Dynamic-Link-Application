import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Link {
  name: string;
  url: string;
}

interface Category {
  category: string;
  department: string;
  links: Link[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  departments = ['CSE', 'MECH', 'CIVIL', 'AERO'];

  // signals for reactive data
  allData = signal<Category[]>([]);
  selectedDept = signal('CSE');
  filteredData = signal<Category[]>([]);

  constructor(private http: HttpClient) {
    // Fetch data from JSON file when component loads
    this.http.get<Category[]>('assets/links.json').subscribe({ //observable
      next: (res) => {  //observer next
        this.allData.set(res);
        // Default department filter
        this.filteredData.set(res.filter(d => d.department === this.selectedDept()));
      },
      error: (err) => {
        console.error('Error loading JSON', err);
      }
    });
  }

  // when clicking on tab
  changeDepartment(dept: string) {
    this.selectedDept.set(dept);
    const filtered = this.allData().filter(d => d.department === dept);
    this.filteredData.set(filtered);
  }

  openLink(url: string) {
    window.open(url, '_blank');
  }
}



