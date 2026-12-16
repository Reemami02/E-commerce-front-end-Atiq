import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { IMonthlySales } from '../../../core/model/report.model';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface IBar {
  label: string;
  total: number;
  height: number;
}

@Component({
  imports: [DecimalPipe],
  selector: 'app-monthly-sales-chart',
  templateUrl: './monthly-sales-chart.html',
})
export class MonthlySalesChart implements OnChanges {
  @Input({ required: true }) months!: IMonthlySales[];

  bars: IBar[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['months']) return;

    const max = Math.max(...this.months.map((m) => m.totalSales), 1);

    this.bars = this.months.map((m) => ({
      label: `${MONTHS[m._id.month - 1]} ${m._id.year}`,
      total: m.totalSales,
      height: Math.max((m.totalSales / max) * 100, 2),
    }));
  }
}
