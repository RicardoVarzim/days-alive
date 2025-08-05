import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DateResult, DisplayFormat } from '../../models/date-result.model';

@Component({
  selector: 'app-results-display',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './results-display.component.html',
  styleUrl: './results-display.component.css'
})
export class ResultsDisplayComponent implements OnChanges {
  @Input() result: DateResult | null = null;
  @Input() displayFormat: DisplayFormat = DisplayFormat.DAYS;
  @Input() isLoading: boolean = false;

  currentValue: number = 0;
  targetValue: number = 0;
  isAnimating: boolean = false;

  ngOnChanges(changes: SimpleChanges) {
    if ((changes['result'] && this.result) || changes['displayFormat']) {
      this.animateValue();
    }
  }

  /**
   * Get the current value based on display format
   */
  getCurrentValue(): number {
    if (!this.result) return 0;
    
    switch (this.displayFormat) {
      case DisplayFormat.DAYS:
        return this.result.formattedResults.days;
      case DisplayFormat.WEEKS:
        return this.result.formattedResults.weeks;
      case DisplayFormat.MONTHS:
        return this.result.formattedResults.months;
      case DisplayFormat.YEARS:
        return this.result.formattedResults.years;
      default:
        return this.result.formattedResults.days;
    }
  }

  /**
   * Get the display text for the format
   */
  getFormatText(): string {
    switch (this.displayFormat) {
      case DisplayFormat.DAYS:
        return 'days';
      case DisplayFormat.WEEKS:
        return 'weeks';
      case DisplayFormat.MONTHS:
        return 'months';
      case DisplayFormat.YEARS:
        return 'years';
      default:
        return 'days';
    }
  }

  /**
   * Get the direction text
   */
  getDirectionText(): string {
    if (!this.result) return '';
    
    if (this.result.direction === 'future') {
      return 'until';
    } else {
      return 'from';
    }
  }

  /**
   * Get the direction color class
   */
  getDirectionColor(): string {
    if (!this.result) return '';
    
    return this.result.direction === 'future' 
      ? 'text-green-600' 
      : 'text-orange-600';
  }

  /**
   * Get the direction icon
   */
  getDirectionIcon(): string {
    if (!this.result) return '';
    
    return this.result.direction === 'future' 
      ? '→' 
      : '←';
  }

  /**
   * Check if the result is for today
   */
  isToday(): boolean {
    if (!this.result) return false;
    return this.result.daysDifference === 0;
  }

  /**
   * Animate the value change
   */
  private animateValue(): void {
    const targetValue = this.getCurrentValue();
    const startValue = this.currentValue;
    const duration = 1000; // 1 second
    const steps = 60;
    const stepValue = (targetValue - startValue) / steps;
    const stepDuration = duration / steps;

    this.isAnimating = true;
    let currentStep = 0;

    const animation = setInterval(() => {
      currentStep++;
      this.currentValue = startValue + (stepValue * currentStep);

      if (currentStep >= steps) {
        this.currentValue = targetValue;
        this.isAnimating = false;
        clearInterval(animation);
      }
    }, stepDuration);
  }

  /**
   * Get the formatted date string
   */
  getFormattedDate(): string {
    if (!this.result) return '';
    
    return this.result.selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
