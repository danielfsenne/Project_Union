export const supabase = {
  from: () => ({
    select: () => ({ order: () => Promise.resolve({ data: [], error: null }) }),
    insert: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: null }) }) }),
    update: () => ({ eq: () => Promise.resolve({ error: null }) }),
    eq: () => ({ single: () => Promise.resolve({ data: null, error: null }) }),
  }),
  channel: () => ({
    on: function () { return this; },
    subscribe: function () { return this; },
  }),
  removeChannel: () => {},
};
