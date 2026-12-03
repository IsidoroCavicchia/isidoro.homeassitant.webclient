export interface Mail {
  readonly id: string;
  readonly sender: string;
  readonly subject: string;
  readonly preview: string;
  readonly body: string;
  readonly time: string;
  readonly unread: boolean;
}
