export type Screen = 'welcome' | 'schedule' | 'activities' | 'dresscode' | 'message' | 'summary';

export interface DatePlan {
  date: string;
  time: string;
  activities: string[];
  customActivity: string;
  dressCode: string;
  customDressCode: string;
  note: string;
}

export const emptyDatePlan: DatePlan = {
  date: '',
  time: '',
  activities: [],
  customActivity: '',
  dressCode: '',
  customDressCode: '',
  note: '',
};
