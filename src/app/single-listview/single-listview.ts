import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-single-listview',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './single-listview.html',
  styleUrl: './single-listview.css',
})
export class SingleListview {
  singleproduct: any;

  constructor(
    private route: ActivatedRoute,
    private apiservice: Apiservice,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    const productid = this.route.snapshot.paramMap.get('titleid');
    if (productid) {
      this.apiservice.getsingleProducts(productid).subscribe((data) => {
        console.log('Single Product Data:', data);
        this.singleproduct = data;
        this.cdr.detectChanges();
      });
    }
  }
}
