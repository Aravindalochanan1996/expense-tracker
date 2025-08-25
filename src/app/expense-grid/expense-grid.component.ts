import { Component, effect, inject, ViewChild } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ExpensesService } from '../services/expenses.service';
import { Expense } from '../models/expense.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-expense-grid',
  imports: [RouterModule, MatTableModule, MatPaginatorModule, MatSnackBarModule, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './expense-grid.component.html',
  styleUrl: './expense-grid.component.scss'
})
export class ExpenseGridComponent {

  expenseService = inject(ExpensesService);
  snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['id', 'title', 'category', 'amount', 'date', 'actions'];
  dataSource = new MatTableDataSource<Expense>([]);
  totalItems: number = 0;
  pageSize: number = 5;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  expenses = this.expenseService.expenses;

  constructor() {
    this.expenseService.getExpenses();

    effect(()=>{
      const expenses = this.expenses();
      this.dataSource.data = expenses;
      this.totalItems = expenses.length;
    })
  }

  onPageChange(event: any) {
    this.pageSize = event.pageSize;
    this.dataSource.paginator = this.paginator;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  deleteExpense(id: number) {
    this.expenseService.deleteExpense(id);
    this.snackBar.open('Expense deleted successfully', 'Close', { duration: 3000 });
  }

}
