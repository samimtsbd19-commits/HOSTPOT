import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { MainDashboard } from "./components/MainDashboard";
import { SessionSettings } from "./components/SessionSettings";
import { UserList } from "./components/UserList";
import { GenerateUser } from "./components/GenerateUser";
import { HotspotActive } from "./components/HotspotActive";
import { Packages } from "./components/Packages";
import { PortalPage } from "./components/PortalPage";
import { CaptivePortal } from "./components/CaptivePortal";
import { Analytics } from "./components/Analytics";
import { RouterManagement } from "./components/RouterManagement";
import { FileManagement } from "./components/FileManagement";
import { TemplateEditor } from "./components/TemplateEditor";
import { Settings } from "./components/Settings";
import { PaymentIntegration } from "./components/PaymentIntegration";
import { IntegrationsDashboard } from "./components/IntegrationsDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: MainDashboard },
      { path: "routers", Component: RouterManagement },
      { path: "files", Component: FileManagement },
      { path: "template-editor", Component: TemplateEditor },
      { path: "settings", Component: Settings },
      { path: "payment", Component: PaymentIntegration },
      { path: "integrations", Component: IntegrationsDashboard },
      { path: "session-settings", Component: SessionSettings },
      { path: "users", Component: UserList },
      { path: "generate-user", Component: GenerateUser },
      { path: "hotspot-active", Component: HotspotActive },
      { path: "packages", Component: Packages },
      { path: "portal", Component: PortalPage },
      { path: "analytics", Component: Analytics },
    ],
  },
  {
    path: "/login",
    Component: CaptivePortal,
  },
  {
    path: "/captive-portal",
    Component: CaptivePortal,
  },
]);