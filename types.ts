export interface Photo {
  url: string;
  caption: string;
}

export interface Album {
  id: string;
  title: string;
  photos: Photo[];
  icon?: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon?: 'heart' | 'ring' | 'cake' | 'star' | 'kiss' | 'party';
}

export interface Message {
  title: string;
  content: string;
}