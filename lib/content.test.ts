import { describe, it, expect } from 'vitest';
import { getAllPosts, getPostBySlug, getAllProjects } from './content';

describe('Content Layer Unit Tests (lib/content.ts)', () => {
  describe('getAllPosts()', () => {
    it('should return all markdown posts with valid structure', () => {
      const posts = getAllPosts();
      expect(posts.length).toBeGreaterThan(0);

      posts.forEach((post) => {
        expect(post.slug).toBeDefined();
        expect(typeof post.slug).toBe('string');
        expect(post.title).toBeTruthy();
        expect(post.excerpt).toBeTruthy();
        expect(post.date).toBeTruthy();
        expect(post.readTime).toBeTruthy();
        expect(post.category).toBeTruthy();
        expect(post.content).toBeTruthy();
      });
    });

    it('should sort posts by order ascending', () => {
      const posts = getAllPosts();
      for (let i = 0; i < posts.length - 1; i++) {
        const currentOrder = posts[i].order ?? 0;
        const nextOrder = posts[i + 1].order ?? 0;
        expect(currentOrder).toBeLessThanOrEqual(nextOrder);
      }
    });
  });

  describe('getPostBySlug()', () => {
    it('should retrieve a post by its valid slug', () => {
      const post = getPostBySlug('aggoa-hybrid-optimization');
      expect(post).toBeDefined();
      expect(post?.title).toContain('AGGOA');
      expect(post?.category).toBe('Mathematics & Algorithms');
    });

    it('should return undefined for a non-existent slug', () => {
      const post = getPostBySlug('non-existent-article-slug-404');
      expect(post).toBeUndefined();
    });
  });

  describe('getAllProjects()', () => {
    it('should return all projects sorted by id', () => {
      const projects = getAllProjects();
      expect(projects.length).toBeGreaterThan(0);

      for (let i = 0; i < projects.length - 1; i++) {
        expect(projects[i].id).toBeLessThanOrEqual(projects[i + 1].id);
      }
    });

    it('should have valid statuses matching ProjectStatus union type', () => {
      const validStatuses = ['Completed', 'Processing', 'Failed'];
      const projects = getAllProjects();

      projects.forEach((project) => {
        expect(validStatuses).toContain(project.status);
        expect(project.title).toBeTruthy();
        expect(project.description).toBeTruthy();
        expect(Array.isArray(project.techStack)).toBe(true);
        expect(project.generalPurpose).toBeTruthy();
        expect(project.myRole).toBeTruthy();
      });
    });

    it('should not contain AGGOA in projects section (must be in blog only)', () => {
      const projects = getAllProjects();
      const aggoaProject = projects.find((p) => p.title.toLowerCase().includes('aggoa'));
      expect(aggoaProject).toBeUndefined();
    });
  });
});
