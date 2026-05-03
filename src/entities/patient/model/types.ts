export type Patient = {
  id: string;
  name: string;
  birthDate: string;
  age: number;
  gender: 'Женский' | 'Мужской';
  avatarUrl: string;
};