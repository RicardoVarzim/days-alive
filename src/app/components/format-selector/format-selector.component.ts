import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatButtonToggleGroup } from '@angular/material/button-toggle';
import { DisplayFormat } from '../../models/date-result.model';

@Component({
  selector: 'app-format-selector',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonToggleModule
  ],
  templateUrl: './format-selector.component.html',
  styleUrl: './format-selector.component.css'
})
export class FormatSelectorComponent {
  @Input() currentFormat: DisplayFormat = DisplayFormat.DAYS;
  @Output() formatChanged = new EventEmitter<DisplayFormat>();

  DisplayFormat = DisplayFormat; // Make enum available in template

  formats = [
    { value: DisplayFormat.DAYS, label: 'Days', icon: '📅' },
    { value: DisplayFormat.WEEKS, label: 'Weeks', icon: '📊' },
    { value: DisplayFormat.MONTHS, label: 'Months', icon: '📆' },
    { value: DisplayFormat.YEARS, label: 'Years', icon: '🎯' }
  ];

  /**
   * Handle format change
   */
  onFormatChange(format: DisplayFormat): void {
    this.currentFormat = format;
    this.formatChanged.emit(format);
  }

  /**
   * Check if a format is currently selected
   */
  isSelected(format: DisplayFormat): boolean {
    return this.currentFormat === format;
  }

  /**
   * Get the display label for a format
   */
  getFormatLabel(format: DisplayFormat): string {
    const formatObj = this.formats.find(f => f.value === format);
    return formatObj ? formatObj.label : 'Days';
  }

  /**
   * Get the icon for a format
   */
  getFormatIcon(format: DisplayFormat): string {
    const formatObj = this.formats.find(f => f.value === format);
    return formatObj ? formatObj.icon : '📅';
  }
}
