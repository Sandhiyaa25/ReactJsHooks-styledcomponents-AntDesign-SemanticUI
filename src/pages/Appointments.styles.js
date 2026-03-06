import styled from "styled-components";

export const PageWrapper = styled.div`
  min-height: 100vh;
  background: #070d1a;
  padding: 30px;
  font-family: "Rajdhani", sans-serif;
`;

export const PageTitle = styled.h1`
  font-family: "Orbitron", sans-serif;
  color: #00e5ff;
  font-size: 20px;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin: 0 0 24px 0;
`;

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const CalendarWrapper = styled.div`
  background: #0d1b2a;
  border: 1px solid rgba(0, 229, 255, 0.15);
  border-radius: 12px;
  padding: 16px;
  overflow: hidden;

  /* Fix black-on-black: all calendar text to light colour */
  .ant-picker-calendar { background: transparent; }
  .ant-picker-panel { background: transparent !important; }
  .ant-picker-body { background: transparent !important; }

  /* Day-of-week headers (Su Mo Tu We ...) */
  .ant-picker-content th {
    color: #00e5ff !important;
    font-family: "Orbitron", sans-serif;
    font-size: 10px;
    letter-spacing: 1px;
  }

  /* All date numbers */
  .ant-picker-cell {
    color: #4a7a8a !important;
  }
  .ant-picker-cell-in-view {
    color: #c5e8ef !important;
  }
  .ant-picker-cell-today .ant-picker-cell-inner {
    border-color: #00e5ff !important;
    color: #00e5ff !important;
  }
  .ant-picker-cell-selected .ant-picker-cell-inner,
  .ant-picker-cell-selected:hover .ant-picker-cell-inner {
    background: rgba(0, 229, 255, 0.18) !important;
    color: #00e5ff !important;
  }
  .ant-picker-cell:hover .ant-picker-cell-inner {
    background: rgba(0, 229, 255, 0.08) !important;
  }

  /* Header (month/year nav) */
  .ant-picker-header { border-bottom: 1px solid rgba(0,229,255,0.1); }
  .ant-picker-header button,
  .ant-picker-header-view button {
    color: #c5e8ef !important;
  }
  .ant-picker-header button:hover { color: #00e5ff !important; }

  /* Calendar cell inner */
  .ant-picker-calendar-date-value {
    color: #c5e8ef !important;
  }
  .ant-picker-calendar-date-content {
    color: #00e5ff;
  }

  /* Time picker — clock face */
  .ant-picker-time-panel-column > li.ant-picker-time-panel-cell .ant-picker-time-panel-cell-inner {
    color: #c5e8ef !important;
  }
  .ant-picker-time-panel-column > li.ant-picker-time-panel-cell-selected .ant-picker-time-panel-cell-inner {
    background: rgba(0,229,255,0.15) !important;
    color: #00e5ff !important;
  }
`;

export const SidePanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Panel = styled.div`
  background: #0d1b2a;
  border: 1px solid rgba(0, 229, 255, 0.15);
  border-radius: 12px;
  padding: 18px;
`;

export const PanelTitle = styled.h3`
  font-family: "Orbitron", sans-serif;
  color: #00e5ff;
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 0 0 14px 0;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const StyledSelect = styled.select`
  background: rgba(0, 229, 255, 0.05);
  border: 1px solid rgba(0, 229, 255, 0.25);
  color: #e0f7fa;
  padding: 8px 10px;
  border-radius: 6px;
  font-family: "Rajdhani", sans-serif;
  font-size: 13px;
  outline: none;
  cursor: pointer;

  option { background: #0d1b2a; color: #e0f7fa; }
`;

export const StyledInput = styled.input`
  background: rgba(0, 229, 255, 0.05);
  border: 1px solid rgba(0, 229, 255, 0.25);
  color: #e0f7fa;
  padding: 8px 10px;
  border-radius: 6px;
  font-family: "Rajdhani", sans-serif;
  font-size: 13px;
  outline: none;
  width: 100%;
  /* Fix black clock icon on dark input */
  color-scheme: dark;

  &:focus { border-color: #00e5ff; }
`;

export const SubmitBtn = styled.button`
  background: linear-gradient(135deg, #00e5ff, #0072ff);
  border: none;
  color: #070d1a;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  font-family: "Orbitron", sans-serif;
  font-size: 11px;
  letter-spacing: 1.5px;
  font-weight: bold;
  transition: opacity 0.2s;

  &:hover { opacity: 0.85; }
`;

export const DuplicateMsg = styled.p`
  color: #ffc107;
  font-size: 12px;
  margin: 0;
  padding: 6px 10px;
  background: rgba(255,193,7,0.08);
  border: 1px solid rgba(255,193,7,0.25);
  border-radius: 5px;
`;

export const SuccessMsg = styled.p`
  color: #4caf50;
  font-size: 12px;
  margin: 0;
  padding: 6px 10px;
  background: rgba(76,175,80,0.08);
  border: 1px solid rgba(76,175,80,0.25);
  border-radius: 5px;
`;

export const ApptItem = styled.div`
  background: rgba(0, 229, 255, 0.04);
  border: 1px solid rgba(0, 229, 255, 0.12);
  border-radius: 8px;
  padding: 10px 12px;
  margin-bottom: 8px;
  font-size: 13px;
  color: #c5e8ef;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  transition: border-color 0.2s;

  &:hover { border-color: rgba(0,229,255,0.3); }
`;

export const CancelBtn = styled.button`
  background: transparent;
  border: 1px solid rgba(254, 126, 7, 0.4);
  color: #d81e0d;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.18s;
  margin-top: 2px;

  &:hover {
    background: #ff5252;
    color: #fff;
    border-color: #d82b2b;
  }
`;