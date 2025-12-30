import { Component } from '@angular/core';
import { ProductsComponent } from './components/products/products.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductsComponent],
  template: `
    <div class="app-container">
      <header>
        <div class="header-content">
          <h1>🛍️ Sistema de Gestión de Productos</h1>
          <p>Aplicación CRUD con Angular 17</p>
        </div>
      </header>
      
      <main>
        <app-products></app-products>
      </main>
      
      <footer>
        <p>© 2024 - Desarrollado con Angular 17 | Arquitectura con Modal</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: linear-gradient(to bottom, #f8f9fa 0%, #e9ecef 100%);
    }

    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px 0;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .header-content {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }

    header h1 {
      margin: 0;
      font-size: 32px;
      font-weight: 700;
    }

    header p {
      margin: 8px 0 0 0;
      opacity: 0.95;
      font-size: 16px;
    }

    main {
      flex: 1;
      padding: 30px 0;
    }

    footer {
      background-color: #2c3e50;
      color: white;
      text-align: center;
      padding: 25px;
      margin-top: auto;
    }

    footer p {
      margin: 0;
      font-size: 14px;
    }
  `]
})
export class AppComponent {}