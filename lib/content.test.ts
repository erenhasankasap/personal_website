import { describe, it, expect } from 'vitest';
import { getAllProjects } from './content';

describe('getAllProjects()', () => {
  it('should return all projects sorted by id', () => {
    const projects = getAllProjects();
    expect(projects).toHaveLength(9);

    for (let i = 0; i < projects.length - 1; i++) {
      expect(projects[i].id).toBeLessThanOrEqual(projects[i + 1].id);
    }
  });

  it('should have valid statuses matching ProjectStatus union type', () => {
    const validStatuses = ['Completed', 'Processing', 'Failed'];
    const projects = getAllProjects();

    projects.forEach((project) => {
      if (project.status) expect(validStatuses).toContain(project.status);
      expect(project.title).toBeTruthy();
      expect(project.description).toBeTruthy();
      expect(Array.isArray(project.techStack)).toBe(true);
      expect(project.content || (project.generalPurpose && project.myRole)).toBeTruthy();
    });
  });

  it('keeps the four featured projects in order', () => {
    expect(getAllProjects().filter(p => p.featured).map(p => p.link)).toEqual([
      '/projects/fuzzy-logic-rag-retrieval',
      '/projects/estiem-local-llm',
      '/projects/credit-card-default-prediction',
      '/projects/maze-solver',
    ]);
  });
});
