import { Route, Routes } from 'react-router';
import AdminLayout from './layouts/AdminLayout';
import StorefrontLayout from './layouts/StorefrontLayout';
import NotFound from './pages/NotFound';
import Home from './pages/storefront/Home';
import Shop from './pages/storefront/Shop';
import Category from './pages/storefront/Category';
import Product from './pages/storefront/Product';
import Search from './pages/storefront/Search';
import Cart from './pages/storefront/Cart';
import Checkout from './pages/storefront/Checkout';
import OrderThanks from './pages/storefront/OrderThanks';
import OrderPay from './pages/storefront/OrderPay';
import DemoPayment from './pages/storefront/DemoPayment';
import Account from './pages/storefront/Account';
import Register from './pages/storefront/Register';
import ForgotPassword from './pages/storefront/ForgotPassword';
import Wishlist from './pages/storefront/Wishlist';
import TrackOrder from './pages/storefront/TrackOrder';
import ContentPage from './pages/storefront/ContentPage';
import SoftwareLicence from './pages/storefront/SoftwareLicence';
import Dashboard from './pages/admin/Dashboard';
import Orders from './pages/admin/Orders';
import OrderCreate from './pages/admin/OrderCreate';
import OrderDetail from './pages/admin/OrderDetail';
import OrderEdit from './pages/admin/OrderEdit';
import OrderInvoices from './pages/admin/OrderInvoices';
import Products from './pages/admin/Products';
import ProductCreate from './pages/admin/ProductCreate';
import ProductEdit from './pages/admin/ProductEdit';
import ProductPageDesign from './pages/admin/ProductPageDesign';
import Categories from './pages/admin/Categories';
import IncompleteCheckouts from './pages/admin/IncompleteCheckouts';
import Customers from './pages/admin/Customers';
import CustomerDetail from './pages/admin/CustomerDetail';
import CourierCheck from './pages/admin/CourierCheck';
import CartsWishlists from './pages/admin/CartsWishlists';
import Reviews from './pages/admin/Reviews';
import Questions from './pages/admin/Questions';
import LandingPages from './pages/admin/LandingPages';
import LandingPageNew from './pages/admin/LandingPageNew';
import LandingPageEdit from './pages/admin/LandingPageEdit';
import LandingPageDesign from './pages/admin/LandingPageDesign';
import Offers from './pages/admin/Offers';
import Coupons from './pages/admin/Coupons';
import Banners from './pages/admin/Banners';
import ContentPages from './pages/admin/ContentPages';
import ContentPageNew from './pages/admin/ContentPageNew';
import ContentPageEdit from './pages/admin/ContentPageEdit';
import Employees from './pages/admin/Employees';
import EmployeeCreate from './pages/admin/EmployeeCreate';
import EmployeeEdit from './pages/admin/EmployeeEdit';
import Roles from './pages/admin/Roles';
import RoleEdit from './pages/admin/RoleEdit';
import AuditLog from './pages/admin/AuditLog';
import Profile from './pages/admin/Profile';
import PrintPreview from './pages/admin/PrintPreview';
import Calls from './pages/admin/Calls';
import Resources from './pages/admin/Resources';
import Updates from './pages/admin/Updates';
import BusinessSettings from './pages/admin/BusinessSettings';
import WebsiteSettings from './pages/admin/WebsiteSettings';
import StorefrontSettings from './pages/admin/StorefrontSettings';
import DeliverySettings from './pages/admin/DeliverySettings';
import PrintingSettings from './pages/admin/PrintingSettings';
import OrderManagementSettings from './pages/admin/OrderManagementSettings';
import PaymentsSettings from './pages/admin/PaymentsSettings';
import CouriersSettings from './pages/admin/CouriersSettings';
import CourierRecordsSettings from './pages/admin/CourierRecordsSettings';
import FraudSettings from './pages/admin/FraudSettings';
import SmsSettings from './pages/admin/SmsSettings';
import EmailSettings from './pages/admin/EmailSettings';
import TelegramSettings from './pages/admin/TelegramSettings';
import CustomerSignInSettings from './pages/admin/CustomerSignInSettings';
import AiSettings from './pages/admin/AiSettings';
import TrackingSettings from './pages/admin/TrackingSettings';
import PhoneSettings from './pages/admin/PhoneSettings';
import Login from './pages/auth/Login';
import AdminForgotPassword from './pages/auth/AdminForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import ConfirmPassword from './pages/auth/ConfirmPassword';
import TwoFactor from './pages/auth/TwoFactor';
import SetupWizard from './pages/system/SetupWizard';
import ComingSoon from './pages/system/ComingSoon';
import LandingPage from './pages/system/LandingPage';

export default function App() {
  return (
    <Routes>
      <Route element={<StorefrontLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="category/:slug" element={<Category />} />
        <Route path="products/:slug" element={<Product />} />
        <Route path="search" element={<Search />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order/:orderId/thank-you" element={<OrderThanks />} />
        <Route path="order/:orderId/pay" element={<OrderPay />} />
        <Route path="pay/demo/:attempt" element={<DemoPayment />} />
        <Route path="account" element={<Account />} />
        <Route path="account/register" element={<Register />} />
        <Route path="account/forgot-password" element={<ForgotPassword />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="track-order" element={<TrackOrder />} />
        <Route path="pages/:slug" element={<ContentPage />} />
        <Route path="software-licence" element={<SoftwareLicence />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="orders" element={<Orders />} />
        <Route path="orders/create" element={<OrderCreate />} />
        <Route path="orders/:orderId" element={<OrderDetail />} />
        <Route path="orders/:orderId/edit" element={<OrderEdit />} />
        <Route path="orders/invoices" element={<OrderInvoices />} />
        <Route path="products" element={<Products />} />
        <Route path="products/create" element={<ProductCreate />} />
        <Route path="products/:productId/edit" element={<ProductEdit />} />
        <Route path="products/:productId/page" element={<ProductPageDesign />} />
        <Route path="categories" element={<Categories />} />
        <Route path="incomplete-checkouts" element={<IncompleteCheckouts />} />
        <Route path="customers" element={<Customers />} />
        <Route path="customers/:customerId" element={<CustomerDetail />} />
        <Route path="customers/courier-check" element={<CourierCheck />} />
        <Route path="customers/carts-wishlists" element={<CartsWishlists />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="questions" element={<Questions />} />
        <Route path="landing-pages" element={<LandingPages />} />
        <Route path="landing-pages/new" element={<LandingPageNew />} />
        <Route path="landing-pages/:pageId/edit" element={<LandingPageEdit />} />
        <Route path="landing-pages/:pageId/design" element={<LandingPageDesign />} />
        <Route path="offers" element={<Offers />} />
        <Route path="coupons" element={<Coupons />} />
        <Route path="content/banners" element={<Banners />} />
        <Route path="content/pages" element={<ContentPages />} />
        <Route path="content/pages/new" element={<ContentPageNew />} />
        <Route path="content/pages/:pageId/edit" element={<ContentPageEdit />} />
        <Route path="employees" element={<Employees />} />
        <Route path="employees/create" element={<EmployeeCreate />} />
        <Route path="employees/:userId/edit" element={<EmployeeEdit />} />
        <Route path="roles" element={<Roles />} />
        <Route path="roles/:roleId" element={<RoleEdit />} />
        <Route path="audit-log" element={<AuditLog />} />
        <Route path="profile" element={<Profile />} />
        <Route path="print/preview" element={<PrintPreview />} />
        <Route path="calls" element={<Calls />} />
        <Route path="resources" element={<Resources />} />
        <Route path="updates" element={<Updates />} />
        <Route path="settings/business" element={<BusinessSettings />} />
        <Route path="settings/website" element={<WebsiteSettings />} />
        <Route path="settings/storefront" element={<StorefrontSettings />} />
        <Route path="settings/delivery" element={<DeliverySettings />} />
        <Route path="settings/printing" element={<PrintingSettings />} />
        <Route path="settings/order-management" element={<OrderManagementSettings />} />
        <Route path="settings/payments" element={<PaymentsSettings />} />
        <Route path="settings/couriers" element={<CouriersSettings />} />
        <Route path="settings/courier-records" element={<CourierRecordsSettings />} />
        <Route path="settings/fraud" element={<FraudSettings />} />
        <Route path="settings/sms" element={<SmsSettings />} />
        <Route path="settings/email" element={<EmailSettings />} />
        <Route path="settings/telegram" element={<TelegramSettings />} />
        <Route path="settings/customer-sign-in" element={<CustomerSignInSettings />} />
        <Route path="settings/ai" element={<AiSettings />} />
        <Route path="settings/tracking" element={<TrackingSettings />} />
        <Route path="settings/phone" element={<PhoneSettings />} />
      </Route>
      {/* Screens without the shop or admin frame */}
      <Route path="admin/login" element={<Login />} />
      <Route path="admin/forgot-password" element={<AdminForgotPassword />} />
      <Route path="admin/reset-password" element={<ResetPassword />} />
      <Route path="admin/confirm-password" element={<ConfirmPassword />} />
      <Route path="admin/two-factor-challenge" element={<TwoFactor />} />
      <Route path="setup" element={<SetupWizard />} />
      <Route path="coming-soon" element={<ComingSoon />} />
      <Route path="landing/:slug" element={<LandingPage />} />
    </Routes>
  );
}
