import type { PatientFileGroup } from './types';

export const patientFileGroupsMock: PatientFileGroup[] = [
  {
    id: 'date-3',
    title: 'Дата 3',
    files: [
      {
        id: '1',
        type: 'photo',
        title: 'Фото',
        date: '15.05.2024',
        time: '10:30',
        imageUrl:
          'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800',
        size: '2.4 MB',
        fileType: 'Изображение (JPG)',
        comment: '',
      },
      {
        id: '2',
        type: 'photo',
        title: 'Фото',
        date: '15.05.2024',
        time: '10:30',
        imageUrl:
          'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800',
        size: '2.1 MB',
        fileType: 'Изображение (JPG)',
        comment: '',
      },
      
      {
        id: '6',
        type: 'document',
        title: 'Скан 3D',
        date: '15.05.2024',
        size: '5.8 MB',
        fileType: 'Документ',
      },
      {
        id: '7',
        type: 'document',
        title: 'Скан прикуса',
        date: '15.05.2024',
        size: '4.1 MB',
        fileType: 'Документ',
      },
    ],
  },
  {
    id: 'date-2',
    title: 'Дата 2',
    files: [
      {
        id: '8',
        type: 'ct',
        title: 'КТ',
        date: '10.05.2024',
        imageUrl:
          'https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=800',
        size: '8.2 MB',
        fileType: 'Изображение (JPG)',
      },
      {
        id: '9',
        type: 'photo',
        title: 'Фото',
        date: '10.05.2024',
        imageUrl:
          'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800',
        size: '2.4 MB',
        fileType: 'Изображение (JPG)',
      },
    ],
  },
];