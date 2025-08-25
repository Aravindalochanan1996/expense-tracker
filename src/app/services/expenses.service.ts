import { Injectable, signal } from '@angular/core';
import { Expense } from '../models/expense.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ExpensesService {

  private expenseSignal = signal<Expense[]>([]);
  private expenseUrl = 'http://localhost:3000/expenses'; // Adjust the URL as needed

  constructor(private http : HttpClient) { }

  getExpenses() {
    this.http.get<Expense[]>(this.expenseUrl)
    .subscribe(expenses => {
      this.expenseSignal.set(expenses);
    });
  }

  get expenses(){
    return this.expenseSignal;
  }

  addExpense(expense: Expense) {
    this.http.post(this.expenseUrl, expense)
    .subscribe(() => {
      this.getExpenses(); // Refresh the expense list after adding
    });
  }

  deleteExpense(id:number){
    this.http.delete(`${this.expenseUrl}/${id}`)
    .subscribe(() => {
      this.getExpenses(); // Refresh the expense list after deletion
    });
  }

  updateExpense(id: string, expense: Expense) {
    this.http.put(`${this.expenseUrl}/${id}`, expense)
    .subscribe(() => {
      this.getExpenses(); // Refresh the expense list after updating
    });
  }

  getExpenseById(id: number) {
    return this.expenseSignal().find(exp => exp.id == id);
    // If you want to fetch from the server instead, uncomment the line below:
    // return this.http.get<Expense>(`${this.expenseUrl}/${id}`);
  }
}
