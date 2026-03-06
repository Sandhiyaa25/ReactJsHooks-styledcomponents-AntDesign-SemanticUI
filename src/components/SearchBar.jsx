import React, { useRef, useEffect } from "react";
import { SearchOutlined, CloseCircleOutlined } from "@ant-design/icons";
import { SearchWrapper, StyledInput, ClearBtn } from "./SearchBar.styles";

// SearchBar
// useRef   – holds reference to the input DOM node
// useEffect – focuses the input on mount so user can type immediately
const SearchBar = ({ value, onChange }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      console.log("[SearchBar] useRef + useEffect – input auto-focused");
    }
  }, []);

  const handleClear = () => {
    onChange("");
    if (inputRef.current) inputRef.current.focus();
  };

  return (
    <SearchWrapper>
      <SearchOutlined style={{ color: "#00e5ff", fontSize: 15, flexShrink: 0 }} />
      <StyledInput
        ref={inputRef}
        type="text"
        placeholder="Search by patient name or city..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <ClearBtn onClick={handleClear} title="Clear search">
          <CloseCircleOutlined style={{ fontSize: 14 }} />
        </ClearBtn>
      )}
    </SearchWrapper>
  );
};

export default SearchBar;