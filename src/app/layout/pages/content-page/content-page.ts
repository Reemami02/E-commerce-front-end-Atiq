import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, of, switchMap, tap } from 'rxjs';
import { IPageContent } from '../../../core/model/page-content.model';
import { PageContentService } from '../../../core/service/page-content.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';
import { ContentBody } from '../../components/content-body/content-body';

@Component({
  imports: [RouterLink, PageTitle, Loader, EmptyState, ContentBody],
  selector: 'app-content-page',
  templateUrl: './content-page.html',
})
export class ContentPage {
  private _cdr = inject(ChangeDetectorRef);
  private _route = inject(ActivatedRoute);
  private _pageService = inject(PageContentService);

  page: IPageContent | null = null;
  loading = true;

  constructor() {
    this._route.paramMap
      .pipe(
        tap(() => { this.loading = true; }),
        switchMap((params) =>
          this._pageService.getPage(params.get('pageName') ?? '').pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((res) => {
        this.page = res ? res.data : null;
        this.loading = false;
        this._cdr.markForCheck();
      });
  }
}
