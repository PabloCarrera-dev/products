import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { ProductFormComponent } from '../product-form/product-form.component';
import { ModalComponent } from '../modal/modal.component';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductFormComponent, ModalComponent],
  template: `
    <div class="container">
      <div class="header">
        <h1>📦 Gestión de Productos</h1>
        <button class="btn btn-primary" (click)="openCreateModal()">
          <span class="icon">+</span> Nuevo Producto
        </button>
      </div>

      <div class="stats-bar">
        <div class="stat-card">
          <div class="stat-number">{{ products.length }}</div>
          <div class="stat-label">Total Productos</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">\${{ getTotalValue() | number:'1.2-2' }}</div>
          <div class="stat-label">Valor Total</div>
        </div>
      </div>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Cargando productos...</p>
      </div>

      <div *ngIf="error" class="alert alert-error">
        {{ error }}
        <button class="btn-close" (click)="error = ''">×</button>
      </div>

      <div *ngIf="!loading && products.length === 0" class="empty-state">
        <div class="empty-icon">📭</div>
        <h3>No hay productos disponibles</h3>
        <p>Comienza creando tu primer producto</p>
        <button class="btn btn-primary" (click)="openCreateModal()">
          Crear Primer Producto
        </button>
      </div>

      <div *ngIf="!loading && products.length > 0" class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th class="actions-header">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of products">
              <td><strong>#{{ product.id }}</strong></td>
              <td>{{ product.name }}</td>
              <td class="description">{{ product.description }}</td>
              <td class="price">\${{ product.price | number:'1.2-2' }}</td>
              <td class="actions">
                <button 
                  class="btn-icon btn-edit" 
                  (click)="openEditModal(product)"
                  title="Editar"
                >
                  ✏️
                </button>
                <button 
                  class="btn-icon btn-delete" 
                  (click)="deleteProduct(product.id!)"
                  title="Eliminar"
                >
                  🗑️
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL PARA CREAR/EDITAR -->
    <app-modal 
      [isOpen]="isModalOpen" 
      [title]="modalTitle"
      (closeModal)="closeModal()"
    >
      <app-product-form
        [product]="selectedProduct"
        [submitButtonText]="isEditMode ? 'Actualizar' : 'Crear'"
        [isSubmitting]="isSubmitting"
        (formSubmit)="onFormSubmit($event)"
        (formCancel)="closeModal()"
      ></app-product-form>
    </app-modal>
  `,
  styles: [`
    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 20px;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    h1 {
      color: #333;
      margin: 0;
      font-size: 32px;
    }

    .stats-bar {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-bottom: 30px;
      max-width: 600px;
    }

    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      border-radius: 10px;
      text-align: center;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
    }

    .stat-number {
      font-size: 36px;
      font-weight: bold;
      margin-bottom: 5px;
    }

    .stat-label {
      font-size: 14px;
      opacity: 0.9;
    }

    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .icon {
      font-size: 18px;
    }

    .loading {
      text-align: center;
      padding: 60px 20px;
    }

    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #667eea;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .alert {
      padding: 15px 20px;
      border-radius: 6px;
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .alert-error {
      background-color: #fee;
      color: #c33;
      border-left: 4px solid #c33;
    }

    .btn-close {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: inherit;
      padding: 0;
      width: 30px;
      height: 30px;
    }

    .empty-state {
      text-align: center;
      padding: 80px 20px;
      background: white;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .empty-icon {
      font-size: 80px;
      margin-bottom: 20px;
    }

    .empty-state h3 {
      color: #333;
      margin-bottom: 10px;
    }

    .empty-state p {
      color: #666;
      margin-bottom: 30px;
    }

    .table-container {
      background: white;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th, td {
      padding: 16px;
      text-align: left;
    }

    th {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-weight: 600;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    tbody tr {
      border-bottom: 1px solid #f0f0f0;
      transition: background-color 0.2s;
    }

    tbody tr:hover {
      background-color: #f8f9ff;
    }

    .description {
      max-width: 300px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .price {
      font-weight: 600;
      color: #28a745;
      font-size: 16px;
    }

    .actions {
      white-space: nowrap;
    }

    .actions-header {
      text-align: center;
    }

    .btn-icon {
      border: none;
      background: none;
      cursor: pointer;
      font-size: 20px;
      padding: 8px;
      margin: 0 4px;
      border-radius: 4px;
      transition: all 0.2s;
    }

    .btn-icon:hover {
      transform: scale(1.2);
    }

    .btn-edit:hover {
      background-color: #fff3cd;
    }

    .btn-delete:hover {
      background-color: #f8d7da;
    }

    @media (max-width: 768px) {
      .header {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }

      .stats-bar {
        grid-template-columns: 1fr;
      }

      .table-container {
        overflow-x: auto;
      }

      table {
        min-width: 800px;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  selectedProduct: Product | null = null;
  isModalOpen: boolean = false;
  isEditMode: boolean = false;
  modalTitle: string = '';
  loading: boolean = false;
  isSubmitting: boolean = false;
  error: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';
    
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los productos. Por favor, intenta de nuevo.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  openCreateModal(): void {
    this.selectedProduct = null;
    this.isEditMode = false;
    this.modalTitle = 'Crear Nuevo Producto';
    this.isModalOpen = true;
  }

  openEditModal(product: Product): void {
    this.selectedProduct = { ...product };
    this.isEditMode = true;
    this.modalTitle = 'Editar Producto';
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedProduct = null;
  }

  onFormSubmit(product: Product): void {
    if (this.isEditMode && this.selectedProduct?.id) {
      this.updateProduct(this.selectedProduct.id, product);
    } else {
      this.createProduct(product);
    }
  }

  createProduct(product: Product): void {
    this.isSubmitting = true;
    
    this.productService.createProduct(product).subscribe({
      next: (newProduct) => {
        this.products.push(newProduct);
        this.isSubmitting = false;
        this.closeModal();
        alert('✅ Producto creado exitosamente');
      },
      error: (err) => {
        this.isSubmitting = false;
        alert('❌ Error al crear el producto');
        console.error(err);
      }
    });
  }

  updateProduct(id: number, product: Product): void {
    this.isSubmitting = true;
    
    this.productService.updateProduct(id, product).subscribe({
      next: (updatedProduct) => {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
          this.products[index] = updatedProduct;
        }
        this.isSubmitting = false;
        this.closeModal();
        alert('✅ Producto actualizado exitosamente');
      },
      error: (err) => {
        this.isSubmitting = false;
        alert('❌ Error al actualizar el producto');
        console.error(err);
      }
    });
  }

  deleteProduct(id: number): void {
    if (!confirm('⚠️ ¿Estás seguro de que deseas eliminar este producto?')) {
      return;
    }
    
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
        alert('✅ Producto eliminado exitosamente');
      },
      error: (err) => {
        alert('❌ Error al eliminar el producto');
        console.error(err);
      }
    });
  }

  getTotalValue(): number {
    return this.products.reduce((sum, product) => sum + product.price, 0);
  }
}