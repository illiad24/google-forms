import { v4 as uuid } from 'uuid';
import { store } from './store.js';
import type { Resolvers } from './generated.js';

export const resolvers: Resolvers = {
  Query: {
    forms: () => store.getAllForms(),
    form: (_, { id }) => store.getForm(id) ?? null,
    responses: (_, { formId }) => store.getResponsesByFormId(formId),
  },
  Mutation: {
    createForm: (_, { title, description, questions }) => {
      const form = {
        id: uuid(),
        title,
        description: description ?? '',
        questions: questions.map((q) => ({ ...q, id: uuid() })),
        createdAt: new Date().toISOString(),
      };
      return store.addForm(form);
    },
    submitResponse: (_, { formId, answers }) => {
      const form = store.getForm(formId);
      if (!form) throw new Error('Form not found');
      const response = {
        id: uuid(),
        formId,
        answers,
        submittedAt: new Date().toISOString(),
      };
      return store.addResponse(response);
    },
  },
};
