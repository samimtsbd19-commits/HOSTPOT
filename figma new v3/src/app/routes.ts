import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Hotspot } from "./pages/Hotspot";
import { Users } from "./pages/Users";
import { UserProfile } from "./pages/UserProfile";
import { Vouchers } from "./pages/Vouchers";
import { Log } from "./pages/Log";
import { ActiveUsers } from "./pages/ActiveUsers";
import { System } from "./pages/System";
import { DHCPLeases } from "./pages/DHCPLeases";
import { TrafficMonitor } from "./pages/TrafficMonitor";
import { Report } from "./pages/Report";
import { Settings } from "./pages/Settings";
import { About } from "./pages/About";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "hotspot", Component: Hotspot },
      { path: "users", Component: Users },
      { path: "user-profile", Component: UserProfile },
      { path: "vouchers", Component: Vouchers },
      { path: "log", Component: Log },
      { path: "active-users", Component: ActiveUsers },
      { path: "system", Component: System },
      { path: "dhcp-leases", Component: DHCPLeases },
      { path: "traffic-monitor", Component: TrafficMonitor },
      { path: "report", Component: Report },
      { path: "settings", Component: Settings },
      { path: "about", Component: About },
    ],
  },
]);
