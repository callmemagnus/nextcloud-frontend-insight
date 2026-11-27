import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/svelte';
import EventViewer from '../src/components/EventViewer.svelte';
import { setupAxiosMock } from './utils';

describe('Event Viewer Error Handling', () => {
  let axiosMock;

  beforeEach(() => {
    setupAxiosMock();
    axiosMock = globalThis.axios;
  });

  it('should display error message on failed report', async () => {
    const { container } = render(EventViewer);
    
    // Simulate error reporting
    fireEvent.click(container.querySelector('.report-button'));
    
    // Verify error state
    expect(container.querySelector('.error-message')).toBeInTheDocument();
    expect(container.querySelector('.error-message').textContent).toContain('Failed to report error');
  });

  it('should reset error state on successful report', async () => {
    const { container } = render(EventViewer);
    
    // Simulate successful report
    axiosMock.post.mockResolvedValue({ status: 200 });
    
    fireEvent.click(container.querySelector('.report-button'));
    
    // Verify success state
    expect(container.querySelector('.success-message')).toBeInTheDocument();
    expect(container.querySelector('.error-message')).not.toBeInTheDocument();
  });
});