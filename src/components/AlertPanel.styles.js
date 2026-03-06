import styled from "styled-components";

export const AlertWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  max-height: 380px;
  overflow-y: auto;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-thumb { background: rgba(0,229,255,0.2); border-radius: 2px; }
`;

export const AlertHeader = styled.h3`
  color: #00e5ff;
  font-family: "Orbitron", sans-serif;
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const AlertCount = styled.span`
  background: #ff5252;
  color: #fff;
  border-radius: 10px;
  padding: 1px 8px;
  font-size: 11px;
  font-family: "Rajdhani", sans-serif;
  font-weight: bold;
  animation: pulse 1.5s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
`;

export const AlertItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid ${(p) => p.$active ? "rgba(255,82,82,0.35)" : "rgba(76,175,80,0.2)"};
  background: ${(p) => p.$active ? "rgba(255,82,82,0.07)" : "rgba(76,175,80,0.04)"};
  transition: all 0.3s;
`;

export const AlertText = styled.p`
  color: ${(p) => p.$resolved ? "#2a5a3a" : "#ffb3b3"};
  font-size: 12px;
  margin: 0 0 2px 0;
  line-height: 1.4;
  text-decoration: ${(p) => p.$resolved ? "line-through" : "none"};
`;

export const AlertMeta = styled.p`
  color: #4a7a8a;
  font-size: 11px;
  margin: 0;
`;

export const NoAlerts = styled.p`
  color: #4caf50;
  font-size: 13px;
  margin: 0;
  padding: 12px 0;
  display: flex;
  align-items: center;
`;

export const ResolveBtn = styled.button`
  background: transparent;
  border: 1px solid rgba(255, 82, 82, 0.5);
  color: #ff8a80;
  padding: 3px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 11px;
  font-family: "Rajdhani", sans-serif;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.2s;

  &:hover {
    background: #ff5252;
    color: #fff;
    border-color: #ff5252;
  }
`;

export const ResolvedBadge = styled.span`
  background: rgba(76, 175, 80, 0.15);
  border: 1px solid rgba(76, 175, 80, 0.3);
  color: #4caf50;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-family: "Rajdhani", sans-serif;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
`;