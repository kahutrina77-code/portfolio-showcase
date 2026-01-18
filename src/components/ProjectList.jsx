import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import ProjectCard from './ProjectCard';

const ProjectList = ({ projects, onDeleteProject }) => {
  if (projects.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1" color="text.secondary">No projects found. Add your first project above!</Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={0}>
      {projects.map((project) => <ProjectCard key={project.id} project={project} onDelete={onDeleteProject} />)}
    </Stack>
  );
};

export default ProjectList;