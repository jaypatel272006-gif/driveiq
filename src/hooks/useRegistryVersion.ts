import { useEffect, useState } from 'react';
import { registryService } from '../services/registryService';

/**
 * Re-renders the consuming component whenever an administrator modifies
 * manufacturers, vehicles, variants, or verified image galleries in storage.
 */
export function useRegistryVersion(): number {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    return registryService.subscribe(() => {
      setVersion(v => v + 1);
    });
  }, []);

  return version;
}
