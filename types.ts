
export enum IssueStatus {
  Pending = 'Pending',
  InProgress = 'In Progress',
  Resolved = 'Resolved',
}

export enum IssueCategory {
  Pothole = 'Pothole',
  Graffiti = 'Graffiti',
  BrokenStreetlight = 'Broken Streetlight',
  Trash = 'Trash & Recycling',
  ParkMaintenance = 'Park Maintenance',
  Other = 'Other',
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  status: IssueStatus;
  date: string;
  location: {
    lat: number;
    lng: number;
  } | null;
  imageUrl: string | null;
}
