import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatePickerComponent } from './components/date-picker/date-picker.component';
import { ResultsDisplayComponent } from './components/results-display/results-display.component';
import { FormatSelectorComponent } from './components/format-selector/format-selector.component';
import { DateCalculatorService } from './services/date-calculator.service';
import { DateResult, DisplayFormat } from './models/date-result.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    DatePickerComponent,
    ResultsDisplayComponent,
    FormatSelectorComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Days Alive Counter';
  
  selectedDate: Date | null = null;
  currentResult: DateResult | null = null;
  currentFormat: DisplayFormat = DisplayFormat.DAYS;
  isLoading: boolean = false;

  constructor(private dateCalculatorService: DateCalculatorService) {}

  ngOnInit() {
    // Initialize with today's date for demo
    this.selectedDate = new Date();
    this.onDateSelected(this.selectedDate);
  }

  /**
   * Handle date selection from date picker
   */
  onDateSelected(date: Date): void {
    this.selectedDate = date;
    this.calculateResult();
  }

  /**
   * Handle date cleared from date picker
   */
  onDateCleared(): void {
    this.selectedDate = null;
    this.currentResult = null;
  }

  /**
   * Handle format change from format selector
   */
  onFormatChanged(format: DisplayFormat): void {
    this.currentFormat = format;
  }

  /**
   * Calculate the date difference result
   */
  private calculateResult(): void {
    if (!this.selectedDate) {
      this.currentResult = null;
      return;
    }

    this.isLoading = true;
    
    // Simulate a small delay for better UX
    setTimeout(() => {
      this.currentResult = this.dateCalculatorService.calculateDateDifference(this.selectedDate!);
      this.isLoading = false;
    }, 300);
  }
}
