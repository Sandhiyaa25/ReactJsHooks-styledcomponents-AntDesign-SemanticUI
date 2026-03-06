import styled from "styled-components";

export const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(0, 229, 255, 0.04);
  border: 1px solid rgba(0, 229, 255, 0.2);
  border-radius: 8px;
  padding: 9px 14px;
  margin-bottom: 16px;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus-within {
    border-color: #00e5ff;
    box-shadow: 0 0 0 2px rgba(0, 229, 255, 0.1);
  }
`;

export const StyledInput = styled.input`
  background: transparent;
  border: none;
  outline: none;
  color: #e0f7fa;
  font-size: 14px;
  width: 100%;
  font-family: "Rajdhani", sans-serif;
  letter-spacing: 0.5px;

  &::placeholder { color: rgba(0, 229, 255, 0.3); }
`;

export const ClearBtn = styled.button`
  background: transparent;
  border: none;
  color: rgba(0, 229, 255, 0.4);
  cursor: pointer;
  padding: 0;
  line-height: 1;
  display: flex;
  align-items: center;
  transition: color 0.2s;

  &:hover { color: #00e5ff; }
`;