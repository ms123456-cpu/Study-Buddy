// Fake data. Replace with data from the server later.
export type Resource = {
  id: string;
  title: string;
  course: string;
  semester: string;
  type: string;
  uploader: string;
  upvotes: number;
};

export const resources: Resource[] = [
  { id: '1', title: 'Data Structures – Complete Notes', course: 'Data Structures', semester: '3rd', type: 'Notes', uploader: 'Ayesha Khan', upvotes: 128 },
  { id: '2', title: 'Object Oriented Programming – Midterm Past Paper', course: 'OOP', semester: '2nd', type: 'Past Paper', uploader: 'Sarah Ahmed', upvotes: 96 },
];
