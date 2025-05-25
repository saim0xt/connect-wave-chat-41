
export interface MessageReactions {
  heart?: number;
  thumbsUp?: number;
  laugh?: number;
  angry?: number;
  wow?: number;
  sad?: number;
}

export interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  senderName?: string;
  time: string;
  status: 'sent' | 'delivered' | 'read';
  reactions?: MessageReactions;
  starred?: boolean;
  edited?: boolean;
  editedAt?: string;
  deleted?: boolean;
  deletedAt?: string;
  replyTo?: number;
  forwarded?: boolean;
  forwardedFrom?: string;
  messageType?: 'text' | 'image' | 'video' | 'audio' | 'document' | 'location';
  mediaUrl?: string;
  fileName?: string;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
}

export interface Chat {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online?: boolean;
  isGroup?: boolean;
  avatar?: string;
  pinned?: boolean;
  muted?: boolean;
  participants?: string[];
  description?: string;
  isTyping?: boolean;
  lastSeen?: string;
}
