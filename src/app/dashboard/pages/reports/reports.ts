import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ISalesReport } from '../../../core/model/report.model';
import { ReportService } from '../../../core/service/report.service';
import { toDateInput } from '../../../core/utils/format';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { IDateRange, ReportFilters } from '../../components/report-filters/report-filters';
import { SalesSummary } from '../../components/sales-summary/sales-summary';
import { TopProductsTable } from '../../components/top-products-table/top-products-table';
import { MonthlySalesChart } from '../../components/monthly-sales-chart/monthly-sales-chart';

@Component({
  imports: [PageTitle, Loader, ReportFilters, SalesSummary, TopProductsTable, MonthlySalesChart],
  selector: 'app-reports',
  templateUrl: './reports.html',
})
export class Reports implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _reports = inject(ReportService);

  report: ISalesReport | null = null;
  loading = false;

  ngOnInit(): void {
    const now = new Date();
    this.load({ startDate: toDateInput(new Date(now.getFullYear(), 0, 2)), endDate: toDateInput(now) });
  }

  load(range: IDateRange) {
    this.loading = true;
    this._reports.getSalesReport(range.startDate, range.endDate).subscribe({
      next: (res) => {
        this.report = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }
}
