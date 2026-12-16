export interface IMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  isSeen: boolean;
  status: 'Pending' | 'Rejected';
  createdAt: string;
}

export interface ISendMessage {
  name: string;
  email: string;
  message: string;
}
