import { inject, Service } from '@angular/core';
import {env} from '../../../../environments/env'
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IResponse } from '../model/response.interface';
import { IProduct } from '../model/product.interface';
@Service()
export class ProductService {
    private apiURL = env.apiURL + 'product'
    private _http = inject(HttpClient)

     getProducts(filters?: {
    category?: string;
    type?: 'men' | 'women';
    name?: string;
    priceMin?: number;
    priceMax?: number;
  }): Observable<IResponse<IProduct[]>> {

    let params = new HttpParams();

    if (filters) {

      if (filters.category) {
        params = params.set('category', filters.category);
      }

      if (filters.type) {
        params = params.set('type', filters.type);
      }

      if (filters.name) {
        params = params.set('name', filters.name);
      }

      if (filters.priceMin !== undefined) {
        params = params.set('priceMin', filters.priceMin);
      }

      if (filters.priceMax !== undefined) {
        params = params.set('priceMax', filters.priceMax);
      }

    }

    return this._http.get<IResponse<IProduct[]>>(
      this.apiURL,
      { params }
    );
  }


  getNewArrivals(): Observable<IResponse<IProduct[]>> {

    return this._http.get<IResponse<IProduct[]>>(
      this.apiURL + '/new-arrivals'
    );

  }


  getProductById(id: string): Observable<IResponse<IProduct>> {

    return this._http.get<IResponse<IProduct>>(
      this.apiURL + '/' + id
    );

  }


  getProductBySlug(slug: string): Observable<IResponse<IProduct>> {

    return this._http.get<IResponse<IProduct>>(
      this.apiURL + '/slug/' + slug
    );

  }


  addProduct(productData: FormData): Observable<IResponse<IProduct>> {

    return this._http.post<IResponse<IProduct>>(
      this.apiURL,
      productData
    );

  }


  updateProduct(id: string, productData: FormData): Observable<IResponse<IProduct>> {

    return this._http.put<IResponse<IProduct>>(
      this.apiURL + '/' + id,
      productData
    );

  }


  // Delete Product
  deleteProduct(id: string): Observable<IResponse<IProduct>> {

    return this._http.delete<IResponse<IProduct>>(
      this.apiURL + '/' + id
    );

  }


}
