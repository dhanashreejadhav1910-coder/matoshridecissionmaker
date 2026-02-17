import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';

export interface Option {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: Option[];
  isAnonymous: boolean;
  allowMultiple: boolean;
  createdAt: string;
  expiresAt?: string;
  status: 'active' | 'closed';
  totalVotes: number;
}

interface PollStore {
  polls: Poll[];
  addPoll: (poll: Omit<Poll, 'id' | 'createdAt' | 'status' | 'totalVotes' | 'options'> & { options: string[] }) => string;
  vote: (pollId: string, optionId: string) => void;
  closePoll: (pollId: string) => void;
  deletePoll: (pollId: string) => void;
  getPoll: (id: string) => Poll | undefined;
}

export const usePollStore = create<PollStore>()(
  persist(
    (set, get) => ({
      polls: [
        {
          id: 'demo-poll-1',
          question: 'Which engineering department has the best projects this year?',
          options: [
            { id: 'opt-1', text: 'Computer Science', votes: 45 },
            { id: 'opt-2', text: 'Mechanical', votes: 32 },
            { id: 'opt-3', text: 'Civil', votes: 15 },
            { id: 'opt-4', text: 'E&TC', votes: 28 },
          ],
          isAnonymous: true,
          allowMultiple: false,
          createdAt: new Date().toISOString(),
          status: 'active',
          totalVotes: 120,
        }
      ],
      addPoll: (pollData) => {
        const id = nanoid(8);
        const newPoll: Poll = {
          id,
          question: pollData.question,
          options: pollData.options.map(text => ({ id: nanoid(), text, votes: 0 })),
          isAnonymous: pollData.isAnonymous,
          allowMultiple: pollData.allowMultiple,
          createdAt: new Date().toISOString(),
          expiresAt: pollData.expiresAt,
          status: 'active',
          totalVotes: 0,
        };
        set((state) => ({ polls: [newPoll, ...state.polls] }));
        return id;
      },
      vote: (pollId, optionId) => {
        set((state) => ({
          polls: state.polls.map((poll) => {
            if (poll.id !== pollId) return poll;
            return {
              ...poll,
              totalVotes: poll.totalVotes + 1,
              options: poll.options.map((opt) =>
                opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
              ),
            };
          }),
        }));
      },
      closePoll: (pollId) => {
        set((state) => ({
          polls: state.polls.map((poll) =>
            poll.id === pollId ? { ...poll, status: 'closed' } : poll
          ),
        }));
      },
      deletePoll: (pollId) => {
        set((state) => ({
          polls: state.polls.filter((poll) => poll.id !== pollId),
        }));
      },
      getPoll: (id) => get().polls.find((p) => p.id === id),
    }),
    {
      name: 'mde-storage',
    }
  )
);
