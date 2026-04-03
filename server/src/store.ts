import type { Form, Response } from './generated.js';

const forms: Form[] = [];
const responses: Response[] = [];

export const store = {
  forms,
  responses,
  addForm: (form: Form): Form => {
    forms.push(form);
    return form;
  },
  getForm: (id: string): Form | undefined => forms.find((f) => f.id === id),
  getAllForms: (): Form[] => forms,
  addResponse: (response: Response): Response => {
    responses.push(response);
    return response;
  },
  getResponsesByFormId: (formId: string): Response[] =>
    responses.filter((r) => r.formId === formId),
  reset: (): void => {
    forms.length = 0;
    responses.length = 0;
  },
};
