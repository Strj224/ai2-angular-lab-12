import { Injectable } from '@angular/core';
import { Person } from './person';

@Injectable({
  providedIn: 'root'
})
export class PersonService {

  private storageKey = 'persons';

  // Pobiera całą listę osób
  getAll(): Person[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  // Zapisuje całą tablicę
  private saveAll(persons: Person[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(persons));
  }

  // Pobiera osobę po indeksie
  getOne(index: number): Person | null {
    const persons = this.getAll();
    return persons[index] ?? null;
  }

  // Dodaje nową osobę
  add(person: Person): void {
    const persons = this.getAll();
    persons.push(person);
    this.saveAll(persons);
  }

  // Usuwa osobę po indeksie
  delete(index: number): void {
    const persons = this.getAll();
    persons.splice(index, 1);
    this.saveAll(persons);
  }
}
