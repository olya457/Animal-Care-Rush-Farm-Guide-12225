import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
type FarmState = {
  learningSaved: string[];
  learningRead: string[];
  recordings: Record<string, { uri: string; name: string }>;
  onboarded: boolean;
  vetName: string;
  vetPhone: string;
  farmAddress: string;
  notes: Record<string, string>;
  checks: Record<string, number[]>;
  inspections: Record<string, number[]>;
};
const empty: FarmState = {
  learningSaved: [],
  learningRead: [],
  recordings: {},
  onboarded: false,
  vetName: '',
  vetPhone: '',
  farmAddress: '',
  notes: {},
  checks: {},
  inspections: {},
};
const key = '@animal-care/farm/v1';
const Context = createContext<{
  state: FarmState;
  ready: boolean;
  update: (patch: Partial<FarmState>) => Promise<boolean>;
}>({ state: empty, ready: false, update: async () => false });
export function StorageProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(empty);
  const [ready, setReady] = useState(false);
  const current = useRef(empty);
  const loadFailed = useRef(false);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    AsyncStorage.getItem(key)
      .then(raw => {
        if (raw) {
          const parsed = JSON.parse(raw);
          const next = { ...empty, ...parsed };
          current.current = next;
          setState(next);
        }
      })
      .catch(() => {
        loadFailed.current = true;
        Alert.alert(
          'Storage unavailable',
          'Your saved information could not be loaded. Please restart the app before changing it.',
        );
      })
      .finally(() => setReady(true));
  }, []);
  const update = async (patch: Partial<FarmState>) => {
    if (loadFailed.current) {
      Alert.alert(
        'Storage unavailable',
        'Restart the app to retry loading your data. Existing saved data has not been overwritten.',
      );
      return false;
    }
    const next = { ...current.current, ...patch };
    current.current = next;
    setState(next);
    let success = true;
    queue.current = queue.current
      .then(() => AsyncStorage.setItem(key, JSON.stringify(next)))
      .catch(() => {
        success = false;
        Alert.alert(
          'Could not save',
          'Your changes are available in this session. Please try saving again.',
        );
      });
    await queue.current;
    return success;
  };
  return (
    <Context.Provider value={{ state, ready, update }}>
      {children}
    </Context.Provider>
  );
}
export const useStorage = () => useContext(Context);
