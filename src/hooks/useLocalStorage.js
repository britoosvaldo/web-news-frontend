import { useState, useEffect } from "react";
import { storage } from "../services/storage";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => storage.read(key, initialValue));

  useEffect(() => {
    storage.write(key, value);
  }, [key, value]);

  const clear = () => {
    setValue(initialValue);
    storage.remove(key);
  };

  return [value, setValue, clear];
}
