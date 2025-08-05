import { Injectable } from '@angular/core';
import { DateResult, FormattedResults } from '../models/date-result.model';

@Injectable({
  providedIn: 'root'
})
export class DateCalculatorService {

  constructor() { }

  /**
   * Calculate the difference between selected date and today
   */
  calculateDateDifference(selectedDate: Date): DateResult {
    const today = new Date();
    const diffTime = selectedDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return {
      selectedDate,
      today,
      daysDifference: Math.abs(diffDays),
      direction: diffDays >= 0 ? 'future' : 'past',
      formattedResults: this.formatResults(Math.abs(diffDays))
    };
  }

  /**
   * Format results in different units
   */
  formatResults(days: number): FormattedResults {
    return {
      days: days,
      weeks: this.daysToWeeks(days),
      months: this.daysToMonths(days),
      years: this.daysToYears(days)
    };
  }

  /**
   * Determine if date is in future or past
   */
  getDirection(selectedDate: Date): 'future' | 'past' {
    const today = new Date();
    const diffTime = selectedDate.getTime() - today.getTime();
    return diffTime >= 0 ? 'future' : 'past';
  }

  /**
   * Convert days to weeks (rounded to nearest week)
   */
  daysToWeeks(days: number): number {
    return Math.round(days / 7);
  }

  /**
   * Convert days to months (approximate - 30.44 days per month)
   */
  daysToMonths(days: number): number {
    return Math.round(days / 30.44);
  }

  /**
   * Convert days to years (approximate - 365.25 days per year)
   */
  daysToYears(days: number): number {
    return Math.round(days / 365.25);
  }

  /**
   * Check if the selected date is today
   */
  isToday(selectedDate: Date): boolean {
    const today = new Date();
    return selectedDate.toDateString() === today.toDateString();
  }

  /**
   * Get formatted date string
   */
  getFormattedDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
} 