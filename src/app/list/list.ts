import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PersonService } from '../person.service';
import { Person } from '../person';
import { NgIf } from '@angular/common';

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
    this.persons = this.personService.getAll();
  }

  delete(index: number) {
    this.personService.delete(index);
    this.persons = this.personService.getAll();
  }
}
