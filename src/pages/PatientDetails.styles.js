import styled from "styled-components";

export const PageWrapper = styled.div`
  min-height: 100vh;
  background: #070d1a;
  padding: 30px;
  font-family: "Rajdhani", sans-serif;
`;

export const BackBtn = styled.button`
  background: transparent;
  border: 1px solid rgba(0, 229, 255, 0.3);
  color: #00e5ff;
  padding: 6px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  font-family: "Rajdhani", sans-serif;
  letter-spacing: 1px;
  margin-bottom: 20px;
  transition: all 0.2s;

  &:hover {
    background: rgba(0, 229, 255, 0.1);
  }
`;

export const PatientHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
`;

export const Avatar = styled.div`
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: linear-gradient(135deg, #00e5ff, #0072ff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Orbitron", sans-serif;
  font-size: 20px;
  color: #070d1a;
  font-weight: bold;
  flex-shrink: 0;
`;

export const PatientName = styled.h2`
  font-family: "Orbitron", sans-serif;
  color: #e0f7fa;
  font-size: 18px;
  margin: 0 0 4px 0;
`;

export const PatientSub = styled.p`
  color: #4a7a8a;
  font-size: 13px;
  margin: 0;
`;

export const TabsWrapper = styled.div`
  .ant-tabs-nav {
    margin-bottom: 20px;
  }

  .ant-tabs-tab {
    color: #4a7a8a !important;
    font-family: "Rajdhani", sans-serif;
    font-size: 14px;
    letter-spacing: 1px;
  }

  .ant-tabs-tab-active .ant-tabs-tab-btn {
    color: #00e5ff !important;
  }

  .ant-tabs-ink-bar {
    background: #00e5ff !important;
  }

  .ant-tabs-content-holder {
    color: #c5e8ef;
  }
`;

export const InfoRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 24px;
  margin-bottom: 10px;
`;

export const InfoItem = styled.div`
  background: rgba(0, 229, 255, 0.04);
  border: 1px solid rgba(0, 229, 255, 0.1);
  border-radius: 8px;
  padding: 12px 16px;
`;

export const InfoLabel = styled.p`
  color: #4a7a8a;
  font-size: 11px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin: 0 0 4px 0;
`;

export const InfoValue = styled.p`
  color: #e0f7fa;
  font-size: 14px;
  margin: 0;
  font-weight: 600;
`;