import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import {
  TextField as MUITextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  Stack,
  Typography,
  Paper,
  MenuItem,
  Box,
  Select,
  InputLabel,
} from '@mui/material';
import ImageInput from './ImageInput';

// Custom TextField component
const TextField = ({ label, required, placeholder, ...props }) => (
  <Box>
    <MUITextField
      variant="outlined"
      fullWidth
      placeholder={placeholder ? placeholder : ''}
      {...props}
    />
  </Box>
);

// Helper function to create Yup validation schema based on fields
const createYupSchema = (fields) => {
  const shape = {};
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    let validator = Yup.string(); // Default to string validation

    if (field.type === 'string') validator = Yup.string();
    if (field.type === 'number') validator = Yup.number();
    if (field.type === 'date') validator = Yup.date();
    if (field.type === 'image') return; // Skip image fields

    // Required field
    if (field.required) {
      validator = validator.required(`${field.label || key} is required`);
    }

    // Add field-specific validation if provided in the schema
    if (field.min) {
      validator = validator.min(field.min, `${field.label || key} must be at least ${field.min}`);
    }
    if (field.max) {
      validator = validator.max(field.max, `${field.label || key} must be at most ${field.max}`);
    }
    if (field.regex) {
      validator = validator.matches(new RegExp(field.regex), `${field.label || key} is invalid`);
    }

    shape[key] = validator;
  });
  return Yup.object().shape(shape);
};

const renderFields = (fields, formik, setSubmittableVals, format, defaultVals) => {
  if (!defaultVals) defaultVals = {};
  const initValues = {};
  Object.keys(fields).forEach((fieldKey) => {
    initValues[fieldKey] = defaultVals ? defaultVals[fieldKey] : ''; // Use value, default, or empty string
  });

  const [actValues, setActValues] = useState(initValues);
  const [fieldOptions, setFieldOptions] = useState({});

  useEffect(() => {
    const updatedOptions = {};
    Object.keys(fields).forEach((fieldKey) => {
      const field = fields[fieldKey];
      if (field.getOptions) {
        updatedOptions[fieldKey] = field.getOptions(actValues); // Call getOptions function based on current values
      } else if (field.options) {
        updatedOptions[fieldKey] = field.options; // Static options
      }
    });
    setFieldOptions(updatedOptions);
  }, [actValues, fields]);

  const handleFieldChange = (e, fieldKey) => {
    const newValue = e.target.value;
    setActValues((prevValues) => ({
      ...prevValues,
      [fieldKey]: newValue,
    }));
  };

  useEffect(() => {
    setSubmittableVals(actValues);
  }, [actValues]);

  const rows = [];
  format.forEach((rowFormat, rowIndex) => {
    const rowFields = rowFormat.map((fieldKey) => fields[fieldKey]);

    const shouldRenderRow = rowFields.every((field) => {
      if (!field) return false;

      // Check for `showIf` condition and ensure formik.values contains the key
      if (field.showIf) {
        const conditionField = Object.keys(field.showIf)[0];
        const conditionValue = field.showIf[conditionField];

        // Check if conditionField exists in formik.values and is not undefined
        return (
          formik.values[conditionField] !== undefined &&
          formik.values[conditionField] === conditionValue
        );
      }

      return true;
    });

    if (!shouldRenderRow) return; // Skip rendering this row if conditions are not met

    rows.push(
      <Stack key={`row-${rowIndex}`} direction="row" spacing={2}>
        {rowFormat.map((fieldKey) => {
          const field = fields[fieldKey];
          const options = fieldOptions[fieldKey] || [];

          return (
            <Stack direction="column" gap={1} key={fieldKey} sx={{ width: '100%' }}>
              <InputLabel>
                <Typography variant="h6" color="primary.textDarkBlue">
                  {field.label || fieldKey}
                  {field.required && (
                    <Typography variant="caption" color="error">
                      {' *'}
                    </Typography>
                  )}
                </Typography>
              </InputLabel>
              {field.type === 'image' ? (
                <ImageInput name={fieldKey} label={fieldKey} />
              ) : (
                <>
                  <Field
                    name={fieldKey}
                    as={field.type === 'select' ? Select : TextField}
                    type={field.type === 'date' ? 'date' : 'text'}
                    required={field.required}
                    placeholder={field.placeholder}
                  >
                    {field.type === 'select' &&
                      options.map((option) => (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                  </Field>
                  <ErrorMessage name={fieldKey} component="div" style={{ color: 'red' }} />
                </>
              )}
            </Stack>
          );
        })}
      </Stack>
    );
  });

  return rows;
};

// WizardStep component for each step
const WizardStep = ({ stepSchema, formik, setSubmittableVals, defaultVals = {} }) => (
  <Stack spacing={3} direction="column">
    {renderFields(
      stepSchema.fields,
      formik.values,
      setSubmittableVals,
      stepSchema.format,
      defaultVals
    )}
  </Stack>
);

// Main Wizard component
const Wizard = ({ schema, onSubmit, sx = {}, defaultValues }) => {
  const [step, setStep] = useState(0);
  const currentStepSchema = schema.schemas[step];
  const [submittableVals, setSubmittableVals] = useState({});

  const validationSchema = createYupSchema(currentStepSchema.fields);

  const handleNext = async (formik) => {
    const errors = await formik.validateForm();
    if (Object.keys(errors).length > 0) {
      console.log('Errors', errors);
      return;
    }

    if (step === schema.steps - 1) {
      console.log('Submitting form', submittableVals);
      handleSubmit(formik.values);
      return;
    }

    setStep((s) => s + 1);
  };

  const handleSubmit = (values) => {
    onSubmit(submittableVals);
  };

  const handleBack = (e) => {
    e.preventDefault();
    setStep((s) => s - 1);
  };

  return (
    <Formik
      initialValues={schema.schemas.reduce((acc, stepSchema) => {
        Object.keys(stepSchema.fields).forEach((fieldKey) => {
          const field = stepSchema.fields[fieldKey];
          if (field.type === 'image') return;
          acc[fieldKey] =
            defaultValues && defaultValues[fieldKey] !== undefined ? defaultValues[fieldKey] : '';
        });
        return acc;
      }, {})}
      validationSchema={validationSchema}
      onSubmit={(values) => handleSubmit(values)}
    >
      {(formik) => (
        <Form>
          <Stack direction="row" spacing="1rem" alignItems="start">
            <Paper
              variant="outlined"
              sx={{ borderRadius: '0.5rem', overflow: 'hidden', flexShrink: 0 }}
            >
              {!schema.noStepper && (
                <Stack spacing={2}>
                  <Typography variant="h6" sx={{ bgcolor: 'primary.gray', p: '0.5rem 1rem' }}>
                    Step {step + 1} of {schema.steps}
                  </Typography>
                  <Stepper activeStep={step} orientation="vertical" sx={{ p: '1rem 2rem' }}>
                    {schema.schemas.map((stepInfo, index) => (
                      <Step key={index}>
                        <StepLabel>
                          <Typography variant="h6">{stepInfo.sectionName}</Typography>
                        </StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                </Stack>
              )}
            </Paper>

            <Paper
              variant="outlined"
              sx={{ borderRadius: '0.5rem', overflow: 'hidden', width: '100%' }}
            >
              <Stack spacing={2}>
                <Typography
                  variant="h6"
                  sx={{ bgcolor: 'primary.gray', p: '0.5rem 1rem', fontWeight: 'bold' }}
                >
                  {currentStepSchema.sectionName}
                </Typography>
                <Stack spacing={2} sx={{ p: 2, width: '100%' }}>
                  <WizardStep
                    defaultVals={defaultValues}
                    stepSchema={currentStepSchema}
                    formik={formik}
                    setSubmittableVals={setSubmittableVals}
                  />

                  <Stack direction="row" justifyContent="end" gap={2}>
                    {step > 0 && (
                      <Button
                        type="button"
                        onClick={handleBack}
                        disabled={formik.isSubmitting}
                        sx={{
                          bgcolor: 'primary.gray',
                          color: 'primary.textDark',
                          padding: '0.75rem 2rem',
                          '&:hover': {
                            bgcolor: 'primary.white',
                          },
                        }}
                      >
                        Back
                      </Button>
                    )}
                    <Button
                      onClick={() => handleNext(formik)}
                      sx={{
                        bgcolor: 'primary.main',
                        color: 'white',
                        padding: '0.75rem 2rem',
                        '&:hover': {
                          bgcolor: 'primary.dark',
                        },
                      }}
                      disabled={formik.isSubmitting}
                      type="button"
                    >
                      {step === schema.steps - 1 ? 'Submit' : 'Next'}
                    </Button>
                  </Stack>
                </Stack>
              </Stack>
            </Paper>
          </Stack>
        </Form>
      )}
    </Formik>
  );
};

export default Wizard;
