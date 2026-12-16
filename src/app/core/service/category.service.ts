import { inject, Service } from '@angular/core';
import {env} from '../../../../environments/env'
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IResponse } from '../model/response.interface';
import { ICategory } from '../model/category.interface';
@Service()
export class CategoryService {
    private apiURL = env.apiURL + 'category';
    private _http = inject(HttpClient)


    getCategories(filters?: {
    type?: 'men' | 'women' | 'all';
    name?: string;
    parentCategory?: string | null;
    }): Observable<IResponse<ICategory[]>> {

    let params = new HttpParams();

    if (filters) {

    if (filters.type) {
        params = params.set('type', filters.type);
    }

    if (filters.name) {
        params = params.set('name', filters.name);
    }

    if (filters.parentCategory !== undefined) {
        params = params.set(
        'parentCategory',
        filters.parentCategory === null ? 'null' : filters.parentCategory
        );
    }

    }

    return this._http.get<IResponse<ICategory[]>>(
    this.apiURL,
    { params }
    );

    }


    getCategoryById(id: string): Observable<IResponse<ICategory>> {

    return this._http.get<IResponse<ICategory>>(
    this.apiURL + '/' + id
    );

    }


    addCategory(category: {
    name: string;
    type: 'men' | 'women' | 'all';
    parentCategory?: string | null;
    }): Observable<IResponse<ICategory>> {

    return this._http.post<IResponse<ICategory>>(
    this.apiURL,
    category
    );

    }


    updateCategory(
    id: string,
    category: {
    name: string;
    type: 'men' | 'women' | 'all';
    parentCategory?: string | null;
    }
    ): Observable<IResponse<ICategory>> {

    return this._http.put<IResponse<ICategory>>(
    this.apiURL + '/' + id,
    category
    );

    }


    deleteCategory(id: string): Observable<IResponse<ICategory>> {

    return this._http.delete<IResponse<ICategory>>(
    this.apiURL + '/' + id
    );

    }

}
