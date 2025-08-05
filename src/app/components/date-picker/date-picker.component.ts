import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { FormsModule, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.css'
})
export class DatePickerComponent implements OnInit {
  @Input() selectedDate: Date | null = null;
  @Output() dateSelected = new EventEmitter<Date>();
  @Output() dateCleared = new EventEmitter<void>();

  dateControl = new FormControl<Date | null>(null, [Validators.required]);
  maxDate = new Date();

  ngOnInit() {
    // Set initial value if provided
    if (this.selectedDate) {
      this.dateControl.setValue(this.selectedDate);
    }

    // Listen for date changes
    this.dateControl.valueChanges.subscribe(date => {
      if (date) {
        this.dateSelected.emit(date);
      } else {
        this.dateCleared.emit();
      }
    });
  }

  /**
   * Clear the selected date
   */
  clearDate(): void {
    this.dateControl.setValue(null);
    this.dateCleared.emit();
  }

  /**
   * Check if the date picker has a valid value
   */
  hasValidDate(): boolean {
    return this.dateControl.valid && this.dateControl.value !== null;
  }

  /**
   * Get formatted date string for display
   */
  getFormattedDate(): string {
    const date = this.dateControl.value;
    if (!date) return '';
    
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
