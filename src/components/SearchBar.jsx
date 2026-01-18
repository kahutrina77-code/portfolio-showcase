import React from 'react';
import { TextField } from '@mui/material';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return <TextField fullWidth placeholder="Search Projects" value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} variant="outlined" sx={{ mb: 3 }} />;
};

export default SearchBar;