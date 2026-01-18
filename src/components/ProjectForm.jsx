import React, { useState } from 'react';
import { Paper, TextField, Button, Box, Typography } from '@mui/material';

const ProjectForm = ({ onAddProject }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      onAddProject({ id: Date.now(), title: title.trim(), description: description.trim() });
      setTitle('');
      setDescription('');
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3, backgroundColor: '#f5f5f5' }}>
      <Typography variant="h6" gutterBottom fontWeight="bold">Add Project</Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField fullWidth label="Title" value={title} onChange={(e) => setTitle(e.target.value)} margin="normal" required />
        <TextField fullWidth label="Description" value={description} onChange={(e) => setDescription(e.target.value)} margin="normal" multiline rows={3} required />
        <Button type="submit" variant="contained" sx={{ mt: 2, textTransform: 'none' }}>Add</Button>
      </Box>
    </Paper>
  );
};

export default ProjectForm;