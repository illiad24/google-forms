import Checkbox from '@mui/material/Checkbox';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import TextField from '@mui/material/TextField';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import type { GetFormQuery } from '../store/api/generated';

type Question = NonNullable<GetFormQuery['form']>['questions'][number];

interface QuestionFieldProps {
  question: Question;
  value: string | string[] | undefined;
  onChange: (value: string | string[]) => void;
  error?: string;
}

export function QuestionField({ question, value, onChange, error }: QuestionFieldProps) {
  const stringValue = typeof value === 'string' ? value : '';
  const arrayValue = Array.isArray(value) ? value : [];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <p className="font-medium text-gray-800 mb-3">
        {question.label}
        {question.required && <span className="text-red-500 ml-1">*</span>}
      </p>

      {question.type === 'TEXT' && (
        <TextField
          fullWidth
          size="small"
          placeholder="Your answer"
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          error={!!error}
          variant="outlined"
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
        />
      )}

      {question.type === 'DATE' && (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            value={stringValue ? dayjs(stringValue) : null}
            onChange={(date) => onChange(date ? date.format('YYYY-MM-DD') : '')}
            slotProps={{
              textField: {
                size: 'small',
                error: !!error,
                sx: { '& .MuiOutlinedInput-root': { borderRadius: '8px' } },
              },
            }}
          />
        </LocalizationProvider>
      )}

      {question.type === 'MULTIPLE_CHOICE' && (
        <RadioGroup value={stringValue} onChange={(_, val) => onChange(val)}>
          {(question.options ?? []).map((opt) => (
            <FormControlLabel
              key={opt}
              value={opt}
              control={
                <Radio
                  size="small"
                  sx={{ color: '#6366f1', '&.Mui-checked': { color: '#6366f1' } }}
                />
              }
              label={<span className="text-sm text-gray-700">{opt}</span>}
            />
          ))}
        </RadioGroup>
      )}

      {question.type === 'CHECKBOX' && (
        <FormGroup>
          {(question.options ?? []).map((opt) => {
            const checked = arrayValue.includes(opt);
            return (
              <FormControlLabel
                key={opt}
                control={
                  <Checkbox
                    size="small"
                    checked={checked}
                    onChange={() =>
                      onChange(
                        checked
                          ? arrayValue.filter((v) => v !== opt)
                          : [...arrayValue, opt],
                      )
                    }
                    sx={{ color: '#6366f1', '&.Mui-checked': { color: '#6366f1' } }}
                  />
                }
                label={<span className="text-sm text-gray-700">{opt}</span>}
              />
            );
          })}
        </FormGroup>
      )}

      {error && <p className="text-red-500 text-xs mt-1.5">{error}</p>}
    </div>
  );
}
