import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './state/theme';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import StubList from './components/stub/StubList';
import StubCreate from './components/stub/StubCreate';
import StubDetail from './components/stub/StubDetail';
import { stubModules } from './data/stubModuleConfigs';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import ProductForm from './pages/ProductForm';
import Inventory from './pages/Inventory';
import StockForm from './pages/StockForm';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import Customers from './pages/Customers';
import CustomerDetail from './pages/CustomerDetail';
import Categories from './pages/Categories';
import CategoryDetail from './pages/CategoryDetail';
import BrandDetail from './pages/BrandDetail';
import Reports from './pages/Reports';
import Users from './pages/Users';
import Settings from './pages/Settings';
import Widgets from './pages/Widgets';
import Placeholder from './pages/Placeholder';

const stubModuleIds = ['pricing', 'promo', 'wallet', 'claims', 'reviews', 'blog', 'loyalty', 'chat'];

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: '100vh', background: 'var(--bg)' }}>
        <Sidebar />
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <TopBar />
          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/products" element={<Products />} />
            <Route path="/products/new" element={<ProductForm />} />
            <Route path="/products/:id/edit" element={<ProductForm />} />
            <Route path="/products/:id" element={<ProductDetail />} />

            <Route path="/inventory" element={<Inventory />} />
            <Route path="/inventory/adjust" element={<StockForm />} />

            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/:id" element={<OrderDetail />} />

            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/:id" element={<CustomerDetail />} />

            <Route path="/categories" element={<Categories />} />
            <Route path="/categories/brand/:id" element={<BrandDetail />} />
            <Route path="/categories/:id" element={<CategoryDetail />} />

            <Route path="/reports" element={<Reports />} />
            <Route path="/users" element={<Users />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/widgets" element={<Widgets />} />

            {stubModuleIds.map(id => (
              <Route key={id} path={`/${id}`} element={<StubList module={stubModules[id]} />} />
            ))}
            {stubModuleIds.map(id => (
              <Route key={`${id}-new`} path={`/${id}/new`} element={<StubCreate module={stubModules[id]} />} />
            ))}
            {stubModuleIds.map(id => (
              <Route key={`${id}-detail`} path={`/${id}/:itemId`} element={<StubDetail module={stubModules[id]} />} />
            ))}

            <Route path="*" element={<Placeholder title="404 · Halaman tidak ditemukan" description="Silakan gunakan menu di kiri untuk berpindah halaman." />} />
          </Routes>
        </div>
      </div>
    </ThemeProvider>
  );
}
