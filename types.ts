
export enum AlertCategory {
  Virus = 'VIRUS',
  AppDeletion = 'APP_DELETION',
}

export interface Alert {
  id: number;
  category: AlertCategory;
  title: string;
  description: string;
  timestamp: string;
}

export enum MessageAuthor {
  User = 'USER',
  AI = 'AI',
}

export interface ChatMessage {
  author: MessageAuthor;
  text: string;
}
