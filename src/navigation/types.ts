import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
export type Routes = {
  Home: undefined;
  LearningLibrary: { topic?: string } | undefined;
  LearningDetail: { id: string };
  Animal: { id: string };
  BodyMap: { id: string };
  Checklist: { id?: string; kind: 'care' | 'preparation' };
  Article: {
    title: string;
    subtitle?: string;
    imageId?: string;
    editorialImage?: import('../data/assets').EditorialImage;
    sections: { title: string; body: string }[];
  };
  FeedLibrary: undefined;
  FeedDetail: { name: string };
  FeedBuilder: { mode: 'stage' | 'safety' | 'routine' };
  FeedResult: {
    id: string;
    mode: 'stage' | 'safety' | 'routine';
    selection: string;
  };
  Behavior: { id: string };
  Signals: { id: string; category: string };
  SignalDetail: { id: string; name: string };
  QuickCheck: { id?: string };
  Compare: { id: string };
  Sounds: { id: string };
  Housing: { id: string };
  HousingMap: { id: string };
  Inspection: { id: string };
  Improvements: { id: string };
  EmergencySelect: { index: number };
  Emergency: { index: number; id: string };
  SafetyGuide: { index: number; id: string; climate?: string };
  Kit: undefined;
  Settings: undefined;
};
export type AppNavigation = NativeStackNavigationProp<Routes>;
export type Props<T extends keyof Routes> = NativeStackScreenProps<Routes, T>;
