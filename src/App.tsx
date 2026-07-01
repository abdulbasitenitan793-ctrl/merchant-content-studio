import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ROUTES } from './config/routes';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { BrandProvider } from './contexts/BrandKitContext';
import { MainLayout } from './components/layout/MainLayout';
import { Toaster } from './components/ui/toaster';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'));
const Login = React.lazy(() => import('./pages/Login'));
const Register = React.lazy(() => import('./pages/Register'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const VideoEditorPage = React.lazy(() => import('./pages/VideoEditorPage'));
const ImageStudioPage = React.lazy(() => import('./pages/ImageStudioPage'));
const CampaignGeneratorPage = React.lazy(() => import('./pages/CampaignGeneratorPage'));
const BrandManagementPage = React.lazy(() => import('./pages/BrandManagementPage'));
const AnalyticsPage = React.lazy(() => import('./pages/AnalyticsPage'));
const DistributionPage = React.lazy(() => import('./pages/DistributionPage'));
const TemplatesPage = React.lazy(() => import('./pages/TemplatesPage'));
const PricingPage = React.lazy(() => import('./pages/PricingPage'));
const SettingsPage = React.lazy(() => import('./pages/SettingsPage'));

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrandProvider>
          <Router>
            <MainLayout>
              <React.Suspense fallback={<div>Loading...</div>}>
                <Routes>
                  <Route path={ROUTES.HOME} element={<Home />} />
                  <Route path={ROUTES.LOGIN} element={<Login />} />
                  <Route path={ROUTES.REGISTER} element={<Register />} />
                  <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
                  <Route path={ROUTES.VIDEO_EDITOR} element={<VideoEditorPage />} />
                  <Route path={ROUTES.IMAGE_STUDIO} element={<ImageStudioPage />} />
                  <Route path={ROUTES.CAMPAIGN_GENERATOR} element={<CampaignGeneratorPage />} />
                  <Route path={ROUTES.BRAND_MANAGEMENT} element={<BrandManagementPage />} />
                  <Route path={ROUTES.ANALYTICS} element={<AnalyticsPage />} />
                  <Route path={ROUTES.DISTRIBUTION} element={<DistributionPage />} />
                  <Route path={ROUTES.TEMPLATES} element={<TemplatesPage />} />
                  <Route path={ROUTES.PRICING} element={<PricingPage />} />
                  <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
                </Routes>
              </React.Suspense>
            </MainLayout>
            <Toaster />
          </Router>
        </BrandProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;