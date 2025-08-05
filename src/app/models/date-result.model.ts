export interface DateResult {
  selectedDate: Date;
  today: Date;
  daysDifference: number;
  direction: 'future' | 'past';
  formattedResults: FormattedResults;
}

export interface FormattedResults {
  days: number;
  weeks: number;
  months: number;
  years: number;
}

export enum DisplayFormat {
  DAYS = 'days',
  WEEKS = 'weeks',
  MONTHS = 'months',
  YEARS = 'years'
} 