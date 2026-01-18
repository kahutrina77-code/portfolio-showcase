import React from 'react';
import { Card, CardContent, IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const ProjectCard = ({ project, onDelete }) => {
  return (
    <Card variant="outlined" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start', '&:hover': { boxShadow: 2 } }}>
      <IconButton onClick={() => onDelete(project.id)} sx={{ m: 1.5, '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.08)' } }} aria-label="delete project">
        <CloseIcon />
      </IconButton>
      <CardContent sx={{ flex: 1, py: 2 }}>
        <Typography variant="h6" component="h3" gutterBottom>{project.title}</Typography>
        <Typography variant="body2" color="text.secondary">{project.description}</Typography>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;