import styled from "styled-components";

export const CardWrapper = styled.div`
  background: linear-gradient(135deg, #0d1b2a 0%, #112240 100%);
  border: 1px solid rgba(0, 229, 255, 0.2);
  border-radius: 12px;
  padding: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 229, 255, 0.15);
  }
`;

export const PatientName = styled.h4`
  color: #e0f7fa;
  font-family: "Orbitron", sans-serif;
  font-size: 13px;
  margin: 0 0 4px 0;
  letter-spacing: 0.5px;
`;

export const PatientMeta = styled.p`
  color: #7ecfdf;
  font-size: 12px;
  margin: 0 0 10px 0;
`;

export const StatusRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
`;