export interface EmergencyEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  photoUri: string | null;
}

export type RootStackParamList = {
  EventList: undefined;
  AddEvent: undefined;
  EventDetail: { event: EmergencyEvent };
};
