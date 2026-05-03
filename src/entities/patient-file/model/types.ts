export type PatientFileType = 'photo' | 'ct' | 'document';

export type PatientFile = {
  id: string;
  type: PatientFileType;
  title: string;
  date: string;
  time?: string;
  imageUrl?: string;
  size?: string;
  fileType?: string;
  comment?: string;
};

export type PatientFileGroup = {
  id: string;
  title: string;
  files: PatientFile[];
};