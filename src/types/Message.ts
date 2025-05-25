
export interface MessageReactions {
  heart?: number;
  thumbsUp?: number;
  laugh?: number;
  angry?: number;
  wow?: number;
  sad?: number;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  senderName?: string;
  timestamp: Date;
  delivered: boolean;
  read: boolean;
  reactions?: MessageReactions;
  starred?: boolean;
  edited?: boolean;
  editedAt?: string;
  deleted?: boolean;
  deletedAt?: string;
  replyTo?: string;
  forwarded?: boolean;
  forwardedFrom?: string;
  messageType?: 'text' | 'image' | 'video' | 'audio' | 'document' | 'location' | 'contact' | 'voice' | 'gif' | 'sticker';
  mediaUrl?: string;
  fileName?: string;
  fileSize?: string;
  duration?: string;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
    isLive?: boolean;
  };
  contact?: {
    name: string;
    phone: string;
    avatar?: string;
  };
  disappearAfter?: number;
  mentions?: string[];
  poll?: {
    question: string;
    options: Array<{
      id: string;
      text: string;
      votes: number;
      voters: string[];
    }>;
    multipleChoice: boolean;
    expiresAt?: string;
  };
}

export interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online?: boolean;
  isGroup?: boolean;
  avatar?: string;
  pinned?: boolean;
  muted?: boolean;
  muteUntil?: string;
  archived?: boolean;
  participants?: string[];
  admins?: string[];
  description?: string;
  isTyping?: boolean;
  typingUsers?: string[];
  lastSeen?: string;
  inviteLink?: string;
  isEphemeral?: boolean;
  ephemeralDuration?: number;
  wallpaper?: string;
  encryptionKey?: string;
  disappearingMessagesTimer?: number;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  about?: string;
  lastSeen?: string;
  online?: boolean;
  blocked?: boolean;
}

export interface Call {
  id: string;
  participants: string[];
  type: 'voice' | 'video';
  status: 'incoming' | 'outgoing' | 'missed' | 'ongoing' | 'ended';
  startTime: string;
  endTime?: string;
  duration?: number;
  isGroup?: boolean;
}

export interface StatusUpdate {
  id: string;
  userId: string;
  userName: string;
  type: 'text' | 'image' | 'video' | 'gif';
  content: string;
  text?: string;
  mediaUrl?: string;
  timestamp: string;
  expiresAt: string;
  views: string[];
  reactions: MessageReactions;
  privacy: 'everyone' | 'contacts' | 'close-friends' | 'custom';
  allowedViewers?: string[];
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'audio' | 'document' | 'link';
  url: string;
  fileName?: string;
  fileSize?: string;
  thumbnail?: string;
  title?: string;
  description?: string;
  favicon?: string;
  duration?: string;
  timestamp: Date;
  messageId?: string;
}
