import React, { useRef } from 'react';

const FormExample = () => {
  const formRefs = {
    nameRef: useRef(null),
    emailRef: useRef(null),
    messageRef: useRef(null)
  };
  
  const validateAndSubmitForm = (e) => {
    e.preventDefault();
    let isValid = true;
    
    // Validation using refs
    if (!formRefs.nameRef.current.value) {
      formRefs.nameRef.current.style.borderColor = 'red';
      isValid = false;
    } else {
      formRefs.nameRef.current.style.borderColor = '';
    }
    
    if (!formRefs.emailRef.current.value.includes('@')) {
      formRefs.emailRef.current.style.borderColor = 'red';
      isValid = false;
    } else {
      formRefs.emailRef.current.style.borderColor = '';
    }
    
    if (isValid) {
      const formData = {
        name: formRefs.nameRef.current.value,
        email: formRefs.emailRef.current.value,
        message: formRefs.messageRef.current.value
      };
      
      console.log('Form submitted:', formData);
      // You would typically send this data to an API
    }
  };

  return (
    <section className="example">
      <h2>3. Form with Multiple Refs</h2>
      <div className="example-content">
        <form onSubmit={validateAndSubmitForm}>
          <div className="form-group">
            <label>Name:</label>
            <input 
              ref={formRefs.nameRef} 
              type="text" 
              defaultValue=""
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input 
              ref={formRefs.emailRef} 
              type="email" 
              defaultValue=""
            />
          </div>
          <div className="form-group">
            <label>Message:</label>
            <textarea 
              ref={formRefs.messageRef} 
              defaultValue=""
            />
          </div>
          <button type="submit">Submit Form</button>
        </form>
      </div>
    </section>
  );
};

export default FormExample;