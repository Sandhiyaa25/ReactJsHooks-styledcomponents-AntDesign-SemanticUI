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
  margin: 0 0 16px 0;
`;

export const StatsRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
`;

export const QuickStat = styled.div`
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid ${(p) => p.$color || "#00e5ff"}33;
  border-left: 3px solid ${(p) => p.$color || "#00e5ff"};
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  color: #7ecfdf;
  display: flex;
  gap: 8px;
  align-items: center;

  strong {
    color: ${(p) => p.$color || "#00e5ff"};
    font-size: 18px;
    font-family: "Orbitron", sans-serif;
  }
`;

export const TableWrapper = styled.div`
  background: #0d1b2a;
  border: 1px solid rgba(0, 229, 255, 0.15);
  border-radius: 12px;
  overflow: hidden;

  .ant-table { background: transparent; color: #c5e8ef; font-family: "Rajdhani", sans-serif; }

  .ant-table-thead > tr > th {
    background: rgba(0, 229, 255, 0.08) !important;
    color: #00e5ff !important;
    font-family: "Orbitron", sans-serif;
    font-size: 11px;
    letter-spacing: 1.5px;
    border-bottom: 1px solid rgba(0, 229, 255, 0.2) !important;
  }

  .ant-table-tbody > tr > td {
    border-bottom: 1px solid rgba(0, 229, 255, 0.06) !important;
    background: transparent !important;
    color: #c5e8ef;
    vertical-align: middle;
  }

  .ant-table-tbody > tr:hover > td {
    background: rgba(0, 229, 255, 0.04) !important;
  }

  .ant-pagination-item a { color: #00e5ff !important; }
  .ant-pagination-item-active { border-color: #00e5ff !important; }
  .ant-pagination-item-link { color: #00e5ff !important; }
`;

export const ActionGroup = styled.div`
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
`;

/*
  ActionBtn – visible on dark background at ALL states:
  - default:  semi-transparent fill so it's never invisible
  - hover:    full solid fill with dark text
  - active:   slightly darker solid fill (not transparent)
  - disabled: muted, clearly non-interactive
*/
export const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${(p) => p.$color
    ? `${p.$color}18`   /* 18 = ~10% opacity of the colour */
    : "rgba(0,229,255,0.08)"
  };
  border: 1px solid ${(p) => p.$color || "#00e5ff"};
  color: ${(p) => p.$color || "#00e5ff"};
  padding: 4px 10px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 11px;
  font-family: "Rajdhani", sans-serif;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: background 0.15s, color 0.15s;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${(p) => p.$color || "#00e5ff"};
    color: #070d1a;
  }

  /* active (mouse held down) – stay visible, slightly lighter */
  &:active:not(:disabled) {
    background: ${(p) => p.$color ? `${p.$color}cc` : "rgba(0,229,255,0.7)"};
    color: #070d1a;
  }

  /* currently-selected state – used for "Outpatient" when patient IS outpatient */
  &:disabled {
    opacity: 1;
    cursor: not-allowed;
    background: rgba(255,255,255,0.03);
    border-color: rgba(255, 255, 255, 0.86);
    color: rgba(255, 255, 255, 0.4);
  }
`;