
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
  messageType?: 'text' | 'image' | 'video' | 'audio' | 'document' | 'location' | 'contact' | 'voice' | 'gif' | 'sticker' | 'poll' | 'thread';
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
  disappearAfter?: number; // minutes
  mentions?: string[];
  poll?: {
    id: string;
    question: string;
    options: Array<{
      id: string;
      text: string;
      votes: number;
      voters: string[];
    }>;
    multipleChoice: boolean;
    expiresAt?: string;
    createdBy: string;
    totalVotes: number;
  };
  threadId?: string; // For threaded messages
  threadCount?: number; // Number of replies in thread
  // Voice message properties
  voiceData?: {
    duration: number;
    waveform?: number[];
    isPlaying?: boolean;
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
  ephemeralDuration?: number; // hours
  wallpaper?: string;
  encryptionKey?: string;
  disappearingMessagesTimer?: number; // minutes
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
