import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../../apiservice';

@Component({
    selector: 'app-dummy-products',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dummy-products.html',
    styleUrl: './dummy-products.css'
})
export class DummyProducts implements OnInit {
    products: any[] = [];

    constructor(private api: Apiservice) { }

    ngOnInit() {
        this.api.getDummyProducts().subscribe((res: any) => {
            this.products = res.products;
        });
    }
}
