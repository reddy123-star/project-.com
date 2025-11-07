
import { Issue, IssueCategory, IssueStatus } from './types';

export const SAMPLE_ISSUES: Issue[] = [
  {
    id: '1',
    title: 'Large Pothole on Main St',
    description: 'There is a very large and dangerous pothole in the right lane of Main Street, right in front of the library. It has already caused a flat tire for one car.',
    category: IssueCategory.Pothole,
    status: IssueStatus.Pending,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    location: { lat: 40.7128, lng: -74.0060 },
    imageUrl: 'https://picsum.photos/seed/pothole/400/300',
  },
  {
    id: '2',
    title: 'Graffiti on Park Bench',
    description: 'Someone has spray-painted graffiti on one of the new benches in Central Park near the fountain.',
    category: IssueCategory.Graffiti,
    status: IssueStatus.InProgress,
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    location: { lat: 40.7851, lng: -73.9683 },
    imageUrl: 'https://picsum.photos/seed/graffiti/400/300',
  },
  {
    id: '3',
    title: 'Streetlight Out on Oak Ave',
    description: 'The streetlight at the corner of Oak Avenue and 5th Street is out, making the intersection very dark and unsafe at night.',
    category: IssueCategory.BrokenStreetlight,
    status: IssueStatus.Resolved,
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    location: { lat: 34.0522, lng: -118.2437 },
    imageUrl: 'https://picsum.photos/seed/streetlight/400/300',
  },
  {
    id: '4',
    title: 'Overflowing Trash Cans at Bus Stop',
    description: 'The trash and recycling bins at the bus stop on Elm Street are overflowing. Litter is starting to blow into the street.',
    category: IssueCategory.Trash,
    status: IssueStatus.Pending,
    date: new Date().toISOString(),
    location: { lat: 41.8781, lng: -87.6298 },
    imageUrl: 'https://picsum.photos/seed/trash/400/300',
  },
];
