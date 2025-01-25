import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../../../shared/modules/material/material.module';
import { HttpClient } from '@angular/common/http';
import { debounceTime, Subject, switchMap } from 'rxjs';
import { MenuItem } from '../../models/menu-item';
import { MatDialog } from '@angular/material/dialog';
import { MenuIngredientsComponent } from '../../components/menu-ingredients/menu-ingredients.component';

@Component({
  selector: 'app-menu-page',
  imports: [MaterialModule],
  templateUrl: './menu-page.component.html',
  styleUrl: './menu-page.component.scss',
})
export class MenuPageComponent implements OnInit {
  pageSize: number = 3;
  private menuOrginal: MenuItem[] = [];
  menuFiltered: MenuItem[] = [];
  selectedTypeOptions: string[] = ['veg', 'nonveg'];
  selectedCategoryOptions: string[] = [];
  categoryOptions: string[] = [];
  searchQuery: string = '';
  searchQuerySubject: Subject<string> = new Subject();
  formatedMenu: Map<string, MenuItem[]> = new Map();
  currentpage: number = 1;
  totalpage: number = 1;
  pagesOptions: number[] = [1, 2, 3];
  currentSelections: string[] = [];
  fillerText = 'Loading Menu...';

  menuUrl =
    'https://api.jsonsilo.com/public/15956c4d-a045-453a-9e72-2f5e76c0332e';

  constructor(private http: HttpClient, public dialog: MatDialog) {}

  ngOnInit(): void {
    const navigationState = window.history.state;
    if (navigationState && navigationState.message) {
      this.searchQuery = navigationState.message;
    }
    this.http.get(this.menuUrl).subscribe((data: any) => {
      this.menuOrginal = data;
      this.setCategoryOptions();
      this.filterMenu();
      this.fillerText = 'Item not found';
    });

    this.searchQuerySubject.pipe(debounceTime(300)).subscribe((result) => {
      this.filterMenu();
    });
  }

  setCurrentPage(pageNumber: number) {
    this.currentpage = pageNumber;
    this.pagesOptions = this.getPageRange(this.currentpage, this.totalpage);
    this.currentSelections = this.getCurrentSelections(this.currentpage);
  }

  setCategoryOptions() {
    this.menuOrginal.forEach((item) => {
      if (!this.categoryOptions.includes(item.subcategory))
        this.categoryOptions.push(item.subcategory);
    });
    this.categoryOptions.sort();
  }

  showTooltip(info: string) {
    let infoList = info.split(',');
    this.openDialog(infoList);
  }
  openDialog(ingredients: string[]): void {
    const dialogRef = this.dialog.open(MenuIngredientsComponent, {
      data: ingredients,
    });
  }
  filterMenu() {
    let filteredData = this.menuOrginal.filter((item) => {
      // Filter by search query
      const matchesSearchQuery =
        !this.searchQuery ||
        item.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        item.subcategory.toLowerCase().includes(this.searchQuery.toLowerCase());

      // Filter by selected type options
      const matchesType =
        this.selectedTypeOptions.length === 0 ||
        this.selectedTypeOptions.includes(item.category.toLowerCase());

      // Filter by selected category options
      const matchesCategory =
        this.selectedCategoryOptions.length === 0 ||
        this.selectedCategoryOptions.includes(item.subcategory);
      // Return true if all conditions match
      return matchesSearchQuery && matchesType && matchesCategory;
    });
    this.formatedMenu = this.formatMenu(filteredData);
    this.totalpage = Math.ceil(this.formatedMenu.size / this.pageSize);
    this.setCurrentPage(1);
    this.pagesOptions = this.getPageRange(this.currentpage, this.totalpage);
  }

  getCurrentSelections(pageNumber: number) {
    const startIndex = (pageNumber - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    let currentIndex = 0;
    const keys: string[] = [];

    for (const key of this.formatedMenu.keys()) {
      if (currentIndex >= startIndex && currentIndex < endIndex) {
        keys.push(String(key)); // Convert key to string
      }
      if (currentIndex >= endIndex) {
        break;
      }
      currentIndex++;
    }

    return keys;
  }

  onSearchQueryChange(query: string): void {
    this.searchQuerySubject.next(query); // Emit the search query
  }
  toggleAll() {
    this.selectedTypeOptions = ['veg', 'nonveg']; // Select both "Veg" and "Non-Veg"
  }
  resetAllFilters() {
    this.searchQuery = '';
    this.selectedTypeOptions = ['veg', 'nonveg'];
    this.selectedCategoryOptions = [];
    this.filterMenu();
  }
  formatMenu(menu: MenuItem[]) {
    const returnobj: Map<string, MenuItem[]> = new Map();
    for (let item of menu) {
      if (!returnobj.has(item.subcategory)) {
        returnobj.set(item.subcategory, []);
      }
      returnobj.get(item.subcategory)?.push(item);
    }
    for (let [key, value] of returnobj) {
      if (value.length === 0) {
        returnobj.delete(key); // Remove the key if the array is empty
      }
    }
    return returnobj;
  }

  getPageRange(currentPage: number, totalPages: number): number[] {
    const pagesToShow = 3; // Number of pages to show in the range
    const halfPages = Math.floor(pagesToShow / 2); // Half of the pages to show, used for adjusting the range

    // Ensure the current page is within valid bounds
    currentPage = Math.max(1, Math.min(currentPage, totalPages));

    let startPage = currentPage - halfPages;
    let endPage = currentPage + halfPages;

    // Adjust start and end pages if they go out of bounds
    if (startPage < 1) {
      startPage = 1;
      endPage = Math.min(pagesToShow, totalPages); // Make sure endPage doesn't exceed totalPages
    }
    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(totalPages - pagesToShow + 1, 1); // Make sure startPage doesn't go below 1
    }

    // Return the range of pages
    const pageRange = [];
    for (let i = startPage; i <= endPage; i++) {
      pageRange.push(i);
    }
    return pageRange;
  }
  getItemsFromFormatedData(key: string) {
    return this.formatedMenu.has(key) ? this.formatedMenu.get(key) : [];
  }
  changePage(value: number) {
    if (
      this.currentpage + value > 0 &&
      this.currentpage + value <= this.totalpage
    ) {
      this.currentpage += value;
    }
    this.setCurrentPage(this.currentpage);
  }
}
