export type User = {
  id: string;
  name: string;
  email: string;
};

const users: User[] = [
  { id: "user_1", name: "Ada Lovelace", email: "ada@example.com" },
];

let nextUserId = 2;

export const usersRepository = {
  findAll(): User[] {
    return users.map((user) => ({ ...user }));
  },

  create(input: Omit<User, "id">): User {
    const user = { id: `user_${nextUserId++}`, ...input };
    users.push(user);
    return { ...user };
  },
};
