export type PollStatus = "not_started" | "ongoing" | "finished";

export interface PollOption {
  id: string;
  poll_id: string;
  text: string;
  votes: number;
  created_at: string;
}

export interface Poll {
  id: string;
  title: string;
  start_date: string;
  end_date: string;
  created_at: string;
  options: PollOption[];
}

export interface PollWithStatus extends Poll {
  status: PollStatus;
}

export interface CreatePollInput {
  title: string;
  start_date: string;
  end_date: string;
  options: string[];
}

export type Database = {
  public: {
    Tables: {
      polls: {
        Row: {
          id: string;
          title: string;
          start_date: string;
          end_date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          start_date: string;
          end_date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          start_date?: string;
          end_date?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      poll_options: {
        Row: {
          id: string;
          poll_id: string;
          text: string;
          votes: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          poll_id: string;
          text: string;
          votes?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          poll_id?: string;
          text?: string;
          votes?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "poll_options_poll_id_fkey";
            columns: ["poll_id"];
            isOneToOne: false;
            referencedRelation: "polls";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
