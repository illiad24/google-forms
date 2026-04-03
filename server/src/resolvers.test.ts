import { store } from './store.js';
import { resolvers } from './resolvers.js';
import type { Form, Response } from './generated.js';

const Q = {
  forms: resolvers.Query!.forms as () => Form[],
  form: resolvers.Query!.form as (_: unknown, args: { id: string }) => Form | null | undefined,
  responses: resolvers.Query!.responses as (_: unknown, args: { formId: string }) => Response[],
};

const M = {
  createForm: resolvers.Mutation!.createForm as (
    _: unknown,
    args: { title: string; description?: string; questions: { label: string; type: string; options?: string[] }[] },
  ) => Form,
  submitResponse: resolvers.Mutation!.submitResponse as (
    _: unknown,
    args: { formId: string; answers: { questionId: string; value: string[] }[] },
  ) => Response,
};

beforeEach(() => store.reset());

// ─── Query.forms ──────────────────────────────────────────────────────────────

describe('Query.forms', () => {
  it('returns empty array when no forms exist', () => {
    expect(Q.forms()).toEqual([]);
  });

  it('returns all created forms', () => {
    M.createForm(undefined, { title: 'A', questions: [] });
    M.createForm(undefined, { title: 'B', questions: [] });
    expect(Q.forms()).toHaveLength(2);
  });
});

// ─── Query.form ───────────────────────────────────────────────────────────────

describe('Query.form', () => {
  it('returns null for unknown id', () => {
    expect(Q.form(undefined, { id: 'nonexistent' })).toBeNull();
  });

  it('returns the correct form by id', () => {
    const created = M.createForm(undefined, { title: 'My Form', questions: [] });
    const found = Q.form(undefined, { id: created.id });
    expect(found?.title).toBe('My Form');
  });
});

// ─── Mutation.createForm ──────────────────────────────────────────────────────

describe('Mutation.createForm', () => {
  it('creates a form with title and description', () => {
    const form = M.createForm(undefined, {
      title: 'Survey',
      description: 'A test survey',
      questions: [],
    });

    expect(form.id).toBeDefined();
    expect(form.title).toBe('Survey');
    expect(form.description).toBe('A test survey');
    expect(form.createdAt).toBeDefined();
  });

  it('assigns unique IDs to each question', () => {
    const form = M.createForm(undefined, {
      title: 'Q Test',
      questions: [
        { label: 'Name?', type: 'TEXT' },
        { label: 'Age?', type: 'TEXT' },
      ],
    });

    expect(form.questions).toHaveLength(2);
    expect(form.questions[0].id).toBeDefined();
    expect(form.questions[1].id).toBeDefined();
    expect(form.questions[0].id).not.toBe(form.questions[1].id);
  });

  it('stores options for MULTIPLE_CHOICE questions', () => {
    const form = M.createForm(undefined, {
      title: 'MC Form',
      questions: [
        { label: 'Pick one', type: 'MULTIPLE_CHOICE', options: ['A', 'B', 'C'] },
      ],
    });

    expect(form.questions[0].options).toEqual(['A', 'B', 'C']);
  });

  it('persists form in the store', () => {
    M.createForm(undefined, { title: 'Stored', questions: [] });
    expect(store.getAllForms()).toHaveLength(1);
  });
});

// ─── Mutation.submitResponse ──────────────────────────────────────────────────

describe('Mutation.submitResponse', () => {
  it('throws if form does not exist', () => {
    expect(() =>
      M.submitResponse(undefined, { formId: 'bad-id', answers: [] }),
    ).toThrow('Form not found');
  });

  it('creates a response linked to the form', () => {
    const form = M.createForm(undefined, { title: 'F', questions: [] });
    const response = M.submitResponse(undefined, {
      formId: form.id,
      answers: [{ questionId: 'q1', value: ['hello'] }],
    });

    expect(response.id).toBeDefined();
    expect(response.formId).toBe(form.id);
    expect(response.answers).toEqual([{ questionId: 'q1', value: ['hello'] }]);
    expect(response.submittedAt).toBeDefined();
  });

  it('persists response in the store', () => {
    const form = M.createForm(undefined, { title: 'F', questions: [] });
    M.submitResponse(undefined, { formId: form.id, answers: [] });
    expect(store.getResponsesByFormId(form.id)).toHaveLength(1);
  });
});

// ─── Query.responses ──────────────────────────────────────────────────────────

describe('Query.responses', () => {
  it('returns empty array when no responses exist', () => {
    const form = M.createForm(undefined, { title: 'F', questions: [] });
    expect(Q.responses(undefined, { formId: form.id })).toEqual([]);
  });

  it('returns only responses for the given formId', () => {
    const f1 = M.createForm(undefined, { title: 'F1', questions: [] });
    const f2 = M.createForm(undefined, { title: 'F2', questions: [] });

    M.submitResponse(undefined, { formId: f1.id, answers: [] });
    M.submitResponse(undefined, { formId: f1.id, answers: [] });
    M.submitResponse(undefined, { formId: f2.id, answers: [] });

    expect(Q.responses(undefined, { formId: f1.id })).toHaveLength(2);
    expect(Q.responses(undefined, { formId: f2.id })).toHaveLength(1);
  });
});
