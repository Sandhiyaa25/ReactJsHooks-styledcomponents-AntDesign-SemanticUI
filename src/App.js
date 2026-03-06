import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardOutlined, TeamOutlined, CalendarOutlined, MedicineBoxOutlined } from "@ant-design/icons";
import { HospitalProvider } from "./context/HospitalContext";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";
import Appointments from "./pages/Appointments";
import "semantic-ui-css/semantic.min.css";

import {
  GlobalStyle,
  AppShell,
  Sidebar,
  SidebarLogo,
  LogoSub,
  NavSection,
  NavLabel,
  NavItem,
  SidebarFooter,
  Main,
} from "./App.styles";

function App() {
  return (
    <HospitalProvider>
      <GlobalStyle />
      <BrowserRouter>
        <AppShell>
          <Sidebar>
            <SidebarLogo>
              MEDI
              <LogoSub>COMMAND SYSTEM</LogoSub>
            </SidebarLogo>

            <NavSection>
              <NavLabel>NAVIGATION</NavLabel>
              <NavItem to="/" end>
                <DashboardOutlined /> Dashboard
              </NavItem>
              <NavItem to="/patients">
                <TeamOutlined /> Patients
              </NavItem>
              <NavItem to="/appointments">
                <CalendarOutlined /> Appointments
              </NavItem>
            </NavSection>

            <SidebarFooter>
              <MedicineBoxOutlined />
              Hospital System
            </SidebarFooter>
          </Sidebar>

          <Main>
            <Routes>
              <Route path="/"            element={<Dashboard />} />
              <Route path="/patients"    element={<Patients />} />
              <Route path="/patient/:id" element={<PatientDetails />} />
              <Route path="/appointments" element={<Appointments />} />
            </Routes>
          </Main>
        </AppShell>
      </BrowserRouter>
    </HospitalProvider>
  );
}

export default App;