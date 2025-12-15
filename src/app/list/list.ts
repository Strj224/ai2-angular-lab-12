import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { PersonService } from '../person.service';
import { Person } from '../person';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List implements OnInit {

  persons: Person[] = [];

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.personService.getAll().subscribe(data => {
      this.persons = data;
    });
  }

  delete(index: number) {
    this.personService.delete(index).subscribe(() => {
      this.load();
    });
  }
}
