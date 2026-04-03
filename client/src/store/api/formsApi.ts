import { api } from './baseApi';
import type {
  GetFormsQuery,
  GetFormsQueryVariables,
  GetFormQuery,
  GetFormQueryVariables,
  GetResponsesQuery,
  GetResponsesQueryVariables,
  CreateFormMutation,
  CreateFormMutationVariables,
  SubmitResponseMutation,
  SubmitResponseMutationVariables,
} from './generated';

const GET_FORMS = `
  query GetForms {
    forms {
      id
      title
      description
      createdAt
    }
  }
`;

const GET_FORM = `
  query GetForm($id: ID!) {
    form(id: $id) {
      id
      title
      description
      questions {
        id
        label
        type
        options
        required
      }
    }
  }
`;

const GET_RESPONSES = `
  query GetResponses($formId: ID!) {
    responses(formId: $formId) {
      id
      formId
      answers {
        questionId
        value
      }
      submittedAt
    }
  }
`;

const CREATE_FORM = `
  mutation CreateForm($title: String!, $description: String, $questions: [QuestionInput!]!) {
    createForm(title: $title, description: $description, questions: $questions) {
      id
      title
    }
  }
`;

const SUBMIT_RESPONSE = `
  mutation SubmitResponse($formId: ID!, $answers: [AnswerInput!]!) {
    submitResponse(formId: $formId, answers: $answers) {
      id
    }
  }
`;

export const formsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getForms: build.query<GetFormsQuery, GetFormsQueryVariables | void>({
      query: (variables) => ({ document: GET_FORMS, variables }),
      providesTags: [{ type: 'Form', id: 'LIST' }],
    }),
    getForm: build.query<GetFormQuery, GetFormQueryVariables>({
      query: (variables) => ({ document: GET_FORM, variables }),
      providesTags: (result) =>
        result?.form ? [{ type: 'Form', id: result.form.id }] : [],
    }),
    getResponses: build.query<GetResponsesQuery, GetResponsesQueryVariables>({
      query: (variables) => ({ document: GET_RESPONSES, variables }),
      providesTags: (_result, _error, { formId }) => [
        { type: 'Response', id: formId },
      ],
    }),
    createForm: build.mutation<CreateFormMutation, CreateFormMutationVariables>({
      query: (variables) => ({ document: CREATE_FORM, variables }),
      invalidatesTags: [{ type: 'Form', id: 'LIST' }],
    }),
    submitResponse: build.mutation<SubmitResponseMutation, SubmitResponseMutationVariables>({
      query: (variables) => ({ document: SUBMIT_RESPONSE, variables }),
      invalidatesTags: (_result, _error, { formId }) => [
        { type: 'Response', id: formId },
      ],
    }),
  }),
});

export const {
  useGetFormsQuery,
  useGetFormQuery,
  useGetResponsesQuery,
  useCreateFormMutation,
  useSubmitResponseMutation,
} = formsApi;
