import styled, { createGlobalStyle } from "styled-components";
import { NavLink } from "react-router-dom";

// ── Global Styles ─────────────────────────────────────────────────────────────
// createGlobalStyle – the only place in the project where global/Ant Design
// class overrides are allowed. Everything else uses Styled Components.
export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@400;500;600&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: #070d1a;
    font-family: "Rajdhani", sans-serif;
  }

  /* ── Ant Design global dark theme overrides ───────────────────── */
  /* These MUST live in createGlobalStyle because antd injects its own
     class names into the document — they cannot be scoped to a component */

  /* Spin */
  .ant-spin-description { color: #00e5ff !important; }

  /* Select dropdown */
  .ant-select-selector {
    background: rgba(0, 229, 255, 0.05) !important;
    border-color: rgba(0, 229, 255, 0.25) !important;
    color: #e0f7fa !important;
  }
  .ant-select-selection-item   { color: #e0f7fa !important; }
  .ant-select-arrow            { color: #00e5ff !important; }
  .ant-select-dropdown {
    background: #0d1b2a !important;
    border: 1px solid rgba(0, 229, 255, 0.2) !important;
  }
  .ant-select-item             { background: #0d1b2a !important; color: #c5e8ef !important; }
  .ant-select-item-option-selected {
    background: rgba(0, 229, 255, 0.15) !important;
    color: #00e5ff !important;
  }
  .ant-select-item-option-active { background: rgba(0, 229, 255, 0.08) !important; }

  /* Tooltip */
  .ant-tooltip-inner {
    background: #0d1b2a;
    border: 1px solid rgba(0, 229, 255, 0.2);
    color: #c5e8ef;
    font-family: "Rajdhani", sans-serif;
  }
  .ant-tooltip-arrow::before  { background: #0d1b2a; }

  /* Modal */
  .ant-modal-content {
    background: #0d1b2a !important;
    border: 1px solid rgba(0, 229, 255, 0.2) !important;
  }
  .ant-modal-header            { background: #0d1b2a !important; }
  .ant-modal-title {
    color: #00e5ff !important;
    font-family: "Orbitron", sans-serif !important;
    font-size: 13px !important;
    letter-spacing: 2px !important;
  }
  .ant-modal-footer .ant-btn-primary {
    background: #00e5ff;
    border-color: #00e5ff;
    color: #070d1a;
  }
  .ant-modal-footer .ant-btn {
    color: #7ecfdf;
    border-color: rgba(0, 229, 255, 0.25);
    background: transparent;
  }

  /* Input inside Modal */
  .ant-input {
    background: rgba(0, 229, 255, 0.05) !important;
    border-color: rgba(0, 229, 255, 0.25) !important;
    color: #e0f7fa !important;
  }
  .ant-input::placeholder      { color: rgba(0, 229, 255, 0.3) !important; }

  /* Progress bar text */
  .ant-progress-text           { color: #7ecfdf !important; }

  /* Table pagination */
  .ant-pagination-item a       { color: #00e5ff !important; }
  .ant-pagination-item-active  {
    border-color: #00e5ff !important;
    background: rgba(0, 229, 255, 0.1) !important;
  }
  .ant-pagination-item-link    { color: #00e5ff !important; }

  /* Keyboard focus ring — visible on dark bg */
  button:focus-visible {
    outline: 2px solid #00e5ff;
    outline-offset: 2px;
  }
`;

// ── Layout ────────────────────────────────────────────────────────────────────

export const AppShell = styled.div`
  display: flex;
  min-height: 100vh;
`;

export const Sidebar = styled.nav`
  width: 220px;
  min-height: 100vh;
  background: #040a14;
  border-right: 1px solid rgba(0, 229, 255, 0.1);
  flex-shrink: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const SidebarLogo = styled.div`
  font-family: "Orbitron", sans-serif;
  color: #00e5ff;
  font-size: 14px;
  letter-spacing: 3px;
  padding: 28px 20px 24px;
  border-bottom: 1px solid rgba(19, 97, 105, 0.1);
  line-height: 1.5;
`;

export const LogoSub = styled.div`
  font-family: "Rajdhani", sans-serif;
  font-size: 10px;
  color: #2a6a7a;
  letter-spacing: 2px;
  margin-top: 4px;
`;

export const NavSection = styled.div`
  padding: 16px 0;
  flex: 1;
`;

export const NavLabel = styled.div`
  font-family: "Orbitron", sans-serif;
  font-size: 9px;
  color: #456e83;
  letter-spacing: 2px;
  padding: 0 20px;
  margin-bottom: 6px;
`;

// NavItem extends NavLink — styled-components supports this via styled(Component)
export const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 20px;
  color: #3a6a7a;
  text-decoration: none;
  font-family: "Rajdhani", sans-serif;
  font-size: 14px;
  letter-spacing: 0.5px;
  font-weight: 500;
  transition: color 0.2s, background 0.2s, border-left-color 0.2s;
  border-left: 2px solid transparent;

  .anticon { font-size: 15px; }

  &:hover {
    color: #7ecfdf;
    background: rgba(0, 229, 255, 0.04);
    border-left-color: rgba(0, 229, 255, 0.3);
  }

  &.active {
    color: #00e5ff;
    background: rgba(0, 229, 255, 0.08);
    border-left-color: #00e5ff;

    .anticon { color: #00e5ff; }
  }
`;

export const SidebarFooter = styled.div`
  padding: 16px 20px;
  border-top: 1px solid rgba(0, 229, 255, 0.08);
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1a3a4a;
  font-size: 11px;
  font-family: "Rajdhani", sans-serif;
`;

export const Main = styled.main`
  flex: 1;
  overflow-x: hidden;
`;