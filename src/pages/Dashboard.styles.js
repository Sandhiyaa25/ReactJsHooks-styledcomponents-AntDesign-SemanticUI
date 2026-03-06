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
  font-size: 22px;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin: 0 0 6px 0;
`;

export const PageSubtitle = styled.p`
  color: #4a7a8a;
  font-size: 13px;
  margin: 0 0 28px 0;
  letter-spacing: 1px;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;

export const StatCard = styled.div`
  background: linear-gradient(135deg, #0d1b2a 0%, #0a1628 100%);
  border: 1px solid ${(p) => p.$critical ? "rgba(255,82,82,0.35)" : "rgba(0,229,255,0.2)"};
  border-radius: 12px;
  padding: 20px 20px 16px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 0 20px ${(p) => p.$critical ? "rgba(255,82,82,0.12)" : "rgba(0,229,255,0.12)"};
  }
`;

export const StatIcon = styled.div`
  font-size: 22px;
  color: ${(p) => p.$color || "#00e5ff"};
  margin-bottom: 10px;
`;

export const StatLabel = styled.p`
  color: #4a7a8a;
  font-size: 11px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin: 0 0 6px 0;
  font-family: "Rajdhani", sans-serif;
`;

export const StatValue = styled.div`
  font-family: "Orbitron", sans-serif;
  font-size: 30px;
  color: ${(p) => p.$critical ? "#ff5252" : "#00e5ff"};
  line-height: 1;
`;

export const AddPatientBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, rgba(0,229,255,0.12), rgba(0,114,255,0.12));
  border: 1px solid rgba(0, 229, 255, 0.35);
  color: #00e5ff;
  padding: 9px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-family: "Orbitron", sans-serif;
  font-size: 11px;
  letter-spacing: 1.5px;
  margin-bottom: 20px;
  transition: all 0.2s;

  &:hover {
    background: rgba(0, 229, 255, 0.18);
    box-shadow: 0 0 16px rgba(0, 229, 255, 0.2);
  }
`;

export const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const Panel = styled.div`
  background: linear-gradient(135deg, #0d1b2a 0%, #0a1628 100%);
  border: 1px solid rgba(0, 229, 255, 0.15);
  border-radius: 12px;
  padding: 20px;
`;

export const PanelTitle = styled.h3`
  font-family: "Orbitron", sans-serif;
  color: #00e5ff;
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 0 0 16px 0;
`;

export const ProgressLabel = styled.div`
  display: flex;
  justify-content: space-between;
  color: #7ecfdf;
  font-size: 12px;
  margin-bottom: 6px;
`;

/* ── Add Patient Modal — fully custom Styled Components, zero antd Modal ─── */

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(4, 10, 20, 0.85);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const ModalBox = styled.div`
  background: linear-gradient(160deg, #0d1b2a 0%, #091422 100%);
  border: 1px solid rgba(0, 229, 255, 0.25);
  border-radius: 14px;
  width: 440px;
  max-width: 95vw;
  box-shadow: 0 0 60px rgba(0, 229, 255, 0.08), 0 24px 48px rgba(0, 0, 0, 0.6);
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 16px;
  border-bottom: 1px solid rgba(0, 229, 255, 0.1);
`;

export const ModalTitle = styled.h2`
  font-family: "Orbitron", sans-serif;
  color: #00e5ff;
  font-size: 13px;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 0;
`;

export const ModalCloseBtn = styled.button`
  background: transparent;
  border: 1px solid rgba(0, 229, 255, 0.2);
  color: #4a7a8a;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover { border-color: #00e5ff; color: #00e5ff; }
`;

export const ModalBody = styled.div`
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ModalField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const FieldLabel = styled.label`
  font-family: "Rajdhani", sans-serif;
  font-size: 11px;
  color: #4a7a8a;
  letter-spacing: 1.5px;
  text-transform: uppercase;
`;

export const FieldInput = styled.input`
  background: rgba(0, 229, 255, 0.04);
  border: 1px solid rgba(0, 229, 255, 0.2);
  border-radius: 7px;
  color: #e0f7fa;
  font-family: "Rajdhani", sans-serif;
  font-size: 14px;
  padding: 9px 13px;
  outline: none;
  transition: border-color 0.2s, background 0.2s;
  width: 100%;

  &::placeholder { color: rgba(0, 229, 255, 0.25); }
  &:focus { border-color: #00e5ff; background: rgba(0, 229, 255, 0.07); }
`;

export const FieldSelect = styled.select`
  background: rgba(0, 229, 255, 0.04);
  border: 1px solid rgba(0, 229, 255, 0.2);
  border-radius: 7px;
  color: #e0f7fa;
  font-family: "Rajdhani", sans-serif;
  font-size: 14px;
  padding: 9px 13px;
  outline: none;
  cursor: pointer;
  width: 100%;
  transition: border-color 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2300e5ff' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 13px center;

  option { background: #0d1b2a; color: #e0f7fa; }
  &:focus { border-color: #00e5ff; }
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 24px 20px;
  border-top: 1px solid rgba(0, 229, 255, 0.08);
`;

export const CancelModalBtn = styled.button`
  background: transparent;
  border: 1px solid rgba(0, 229, 255, 0.2);
  color: #4a7a8a;
  padding: 9px 20px;
  border-radius: 7px;
  cursor: pointer;
  font-family: "Rajdhani", sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  transition: all 0.2s;

  &:hover { border-color: rgba(0, 229, 255, 0.4); color: #7ecfdf; }
`;

export const ConfirmModalBtn = styled.button`
  background: linear-gradient(135deg, #00e5ff, #0072ff);
  border: none;
  color: #070d1a;
  padding: 9px 24px;
  border-radius: 7px;
  cursor: pointer;
  font-family: "Orbitron", sans-serif;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 1.5px;
  transition: opacity 0.2s, box-shadow 0.2s;

  &:hover { opacity: 0.88; box-shadow: 0 0 16px rgba(0, 229, 255, 0.35); }
  &:disabled { opacity: 0.35; cursor: not-allowed; }
`;

export const ValidationMsg = styled.p`
  color: #ff8a80;
  font-size: 11px;
  font-family: "Rajdhani", sans-serif;
  margin: 0;
  padding: 0 2px;
`;

/* Wrapper that provides spacing around antd Progress bars
   so we never need style={{ marginBottom }} inline          */
export const ProgressRow = styled.div`
  margin-bottom: ${(p) => p.$mb || "6"}px;
`;