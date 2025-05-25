
export interface MessageReactions {
  heart?: number;
  thumbsUp?: number;
  laugh?: number;
  angry?: number;
}

export interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  time: string;
  status: 'sent' | 'delivered' | 'read';
  reactions?: MessageReactions;
  starred?: boolean;
}
