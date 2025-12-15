import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http: HttpClient) { }
  // getProduct() removed to enforce new API usage
  getsingleProducts(id: string) {
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }
  getDummyProducts() {
    return this.http.get('https://dummyjson.com/products');
  }
}
