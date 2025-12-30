import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
      <div class="form-group">
        <label for="name">Nombre del Producto *</label>
        <input 
          id="name" 
          type="text" 
          formControlName="name"
          placeholder="Ej: Laptop HP"
          [class.invalid]="isFieldInvalid('name')"
        >
        <span class="error-message" *ngIf="isFieldInvalid('name')">
          El nombre es requerido (mínimo 3 caracteres)
        </span>
      </div>

      <div class="form-group">
        <label for="description">Descripción *</label>
        <textarea 
          id="description" 
          formControlName="description"
          rows="4"
          placeholder="Describe el producto..."
          [class.invalid]="isFieldInvalid('description')"
        ></textarea>
        <span class="error-message" *ngIf="isFieldInvalid('description')">
          La descripción es requerida (mínimo 10 caracteres)
        </span>
      </div>

      <div class="form-group">
        <label for="price">Precio ($) *</label>
        <input 
          id="price" 
          type="number" 
          formControlName="price"
          step="0.01"
          placeholder="0.00"
          [class.invalid]="isFieldInvalid('price')"
        >
        <span class="error-message" *ngIf="isFieldInvalid('price')">
          El precio debe ser mayor a 0
        </span>
      </div>

      <div class="form-actions">
        <button 
          type="button" 
          class="btn btn-secondary"
          (click)="onCancel()"
        >
          Cancelar
        </button>
        <button 
          type="submit" 
          class="btn btn-primary"
          [disabled]="productForm.invalid || isSubmitting"
        >
          {{ isSubmitting ? 'Guardando...' : submitButtonText }}
        </button>
      </div>
    </form>
  `,
  styles: [`
    .form-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      color: #333;
      font-weight: 500;
      font-size: 14px;
    }

    input, textarea {
      width: 100%;
      padding: 12px;
      border: 2px solid #e0e0e0;
      border-radius: 6px;
      font-size: 14px;
      transition: all 0.3s;
      font-family: inherit;
    }

    input:focus, textarea:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    input.invalid, textarea.invalid {
      border-color: #dc3545;
    }

    .error-message {
      color: #dc3545;
      font-size: 12px;
      margin-top: 5px;
      display: block;
    }

    .form-actions {
      display: flex;
      gap: 15px;
      justify-content: flex-end;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e0e0e0;
    }

    .btn {
      padding: 12px 30px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #5a6268;
    }
  `]
})
export class ProductFormComponent implements OnInit, OnChanges {
  @Input() product: Product | null = null;
  @Input() submitButtonText: string = 'Guardar';
  @Input() isSubmitting: boolean = false;
  
  @Output() formSubmit = new EventEmitter<Product>();
  @Output() formCancel = new EventEmitter<void>();

  productForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  ngOnChanges(): void {
    if (this.productForm && this.product) {
      this.productForm.patchValue(this.product);
    } else if (this.productForm && !this.product) {
      this.productForm.reset();
    }
  }

  private initForm(): void {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: [0, [Validators.required, Validators.min(0.01)]]
    });

    if (this.product) {
      this.productForm.patchValue(this.product);
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.productForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.formSubmit.emit(this.productForm.value);
    } else {
      this.markAllFieldsAsTouched();
    }
  }

  onCancel(): void {
    this.formCancel.emit();
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.productForm.controls).forEach(key => {
      this.productForm.get(key)?.markAsTouched();
    });
  }
}