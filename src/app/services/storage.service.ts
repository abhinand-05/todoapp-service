// closure encapsulating localStorage access for a given key
export function createStorage(key: string) {
    const read = () => {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    };
  
    const write = (data: any) => {
      localStorage.setItem(key, JSON.stringify(data));
    };
  
    return {
      get: () => read(),
      set: (data: any) => write(data),
      clear: () => localStorage.removeItem(key)
    };
  }
  