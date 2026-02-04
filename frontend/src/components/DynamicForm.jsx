import React, { useState } from 'react';

const DynamicForm = ({ fields, onSubmit, loading }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
    // Clear error for this field
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    fields.forEach(field => {
      if (field.required && !formData[field.fieldName]) {
        newErrors[field.fieldName] = `${field.fieldName} is required`;
      }
      
      if (field.fieldType === 'email' && formData[field.fieldName]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData[field.fieldName])) {
          newErrors[field.fieldName] = 'Please enter a valid email';
        }
      }
      
      if (field.fieldType === 'number' && formData[field.fieldName]) {
        if (isNaN(formData[field.fieldName])) {
          newErrors[field.fieldName] = 'Please enter a valid number';
        }
      }
      
      if (field.fieldType === 'dropdown' && field.options && formData[field.fieldName]) {
        if (!field.options.includes(formData[field.fieldName])) {
          newErrors[field.fieldName] = `Please select a valid option`;
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submission data:', formData);
    if (validateForm()) {
      onSubmit(formData);
    } else {
      console.log('Form validation failed:', errors);
    }
  };

  const renderField = (field) => {
    const commonProps = {
      id: field.fieldName,
      name: field.fieldName,
      value: formData[field.fieldName] || '',
      onChange: (e) => {
        console.log(`${field.fieldName} changed:`, e.target.value);
        handleChange(field.fieldName, e.target.value);
      },
      className: `mt-1 block w-full px-3 py-2 border ${errors[field.fieldName] ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`,
      required: field.required
    };

    switch (field.fieldType) {
      case 'text':
        return <input type="text" {...commonProps} />;
      
      case 'email':
        return <input type="email" {...commonProps} />;
      
      case 'number':
        return <input type="number" {...commonProps} />;
      
      case 'dropdown':
        return (
          <select {...commonProps}>
            <option value="">Select an option</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      
      default:
        return <input type="text" {...commonProps} />;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={index}>
            <label htmlFor={field.fieldName} className="block text-sm font-medium text-gray-700">
              {field.fieldName}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {renderField(field)}
            {errors[field.fieldName] && (
              <p className="mt-1 text-sm text-red-600">{errors[field.fieldName]}</p>
            )}
            {field.fieldType === 'dropdown' && field.options && (
              <p className="mt-1 text-xs text-gray-500">
                Options: {field.options.join(', ')}
              </p>
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Registering...' : 'Register for Event'}
      </button>
    </form>
  );
};

export default DynamicForm;