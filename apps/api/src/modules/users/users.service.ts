import { usersRepository } from "./users.repository";

export const usersService = {
  list() {
    return usersRepository.findAll();
  },

  create(input: { name: string; email: string }) {
    return usersRepository.create(input);
  },
};
