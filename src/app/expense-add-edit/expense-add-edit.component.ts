import { Component, effect, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ExpensesService } from '../services/expenses.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { Expense } from '../models/expense.model';

@Component({
  selector: 'app-expense-add-edit',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    CommonModule,
  ],
  templateUrl: './expense-add-edit.component.html',
  styleUrl: './expense-add-edit.component.scss',
})
export class ExpenseAddEditComponent {
  expenseService = inject(ExpensesService);
  router = inject(Router);
  snackBar = inject(MatSnackBar);
  route = inject(ActivatedRoute);
  categories = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Health'];
  expenseForm: FormGroup;
  isEditMode: boolean = false;
  expenseId: number = 0;

  constructor(private fb: FormBuilder) {
    this.expenseForm = this.fb.group({
      title : ['', Validators.required],
      category: ['', Validators.required],
      amount : [null, [Validators.required, Validators.min(0)]], 
      date: ['', Validators.required],
    })

    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.expenseId = +id;
        this.expenseService.getExpenses();

        // Assuming expenses are stored in a property called 'expenses' in the service
        effect(() => {
          const expenses = this.expenseService.expenses();
          if (expenses.length > 0) {
            this.loadExpenseData(this.expenseId);
          }
        })
        // Load the expense data for editing
        // const expense = this.expenseService.getExpenseById(this.expenseId);
        // if (expense) {
        //   this.expenseForm?.patchValue({
        //     title: expense.title,
        //     category: expense.category,
        //     amount: expense.amount,
        //     date: new Date(expense.date),
        //   });
        // }
      }
    });
  }

  loadExpenseData(expenseId : number) {
    const expense = this.expenseService.getExpenseById(expenseId);
    if (expense) {
      this.expenseForm?.patchValue({
        title: expense.title,
        category: expense.category,
        amount: expense.amount,
        date: new Date(expense.date),
      });
    }
    
  }

  onSubmit(){
    if(this.expenseForm.valid){
      const expense: Expense = {...this.expenseForm.value, id: this.expenseId}
      if(this.isEditMode && this.expenseId !== null){
        this.expenseService.updateExpense(this.expenseId.toString(), expense);
        this.snackBar.open('Expense updated successfully', 'Close', {duration: 3000});
      } else {
        this.expenseService.addExpense(expense);
        this.snackBar.open('Expense added successfully', 'Close', {duration: 3000});
      }
      this.router.navigate(['/dashboard']);
     }

    }
  
}
