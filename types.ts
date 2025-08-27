export enum Gender {
  LakiLaki = 'Laki-Laki',
  Perempuan = 'Perempuan',
}

export interface Guide {
  id: string;
  name: string;
  gender: Gender;
  birthPlace: string;
  birthDate: string; // YYYY-MM-DD format for input type="date"
  phone: string;
  address: string;
  company: string;
  guestNationality: string;
  photo?: string; // base64 data URL
}

export interface AttendanceRecord {
  id: string;
  guideId: string;
  guideName: string;
  guidePhone: string;
  guestNationality: string;
  checkInTime: string; // ISO 8601 string
}