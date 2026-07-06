import { describe, it, expect, vi } from 'vitest';
import { AuthForge } from './AuthForge';

describe('AuthForge Core', () => {
  it('should initialize correctly with config', () => {
    const authForge = new AuthForge({ secret: 'test-secret' });
    expect(authForge.config.secret).toBe('test-secret');
    expect(authForge.config.sessionMaxAge).toBe(2592000000); // 30 days
  });

  it('should call plugin initialize methods', () => {
    const mockPlugin = {
      name: 'mock',
      initialize: vi.fn(),
    };
    
    const authForge = new AuthForge({
      secret: 'test-secret',
      plugins: [mockPlugin],
    });
    
    expect(mockPlugin.initialize).toHaveBeenCalledWith(authForge);
  });
});
