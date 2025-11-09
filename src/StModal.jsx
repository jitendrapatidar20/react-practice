import React,{useEffect,useState} from 'react';
import { Alert,Confirm,CustomDialog,StaticDialog, useDialog } from 'react-st-modal';

import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
// import SimpleHookModal from './SimpleHookModal';

   
  class CustomDialogContent extends React.Component {
    render() {
        return (
            <>
            <Formik
                initialValues={{
                    firstName: '',
                    lastName: '',
                    email: '',
                    password: '',
                    confirmPassword: ''
                }}
                validationSchema={Yup.object().shape({
                    firstName: Yup.string()
                        .required('First Name is required'),
                    lastName: Yup.string()
                        .required('Last Name is required'),
                    email: Yup.string()
                        .email('Email is invalid')
                        .required('Email is required'),
                    password: Yup.string()
                        .min(6, 'Password must be at least 6 characters')
                        .required('Password is required'),
                    confirmPassword: Yup.string()
                        .oneOf([Yup.ref('password'), null], 'Passwords must match')
                        .required('Confirm Password is required')
                })}
                onSubmit={fields => {
                    alert('SUCCESS!! :-)\n\n' + JSON.stringify(fields, null, 4))
                }}
                render={({ errors, status, touched }) => (
                    <Form>
                    <div class="modal-content">
                    <fieldset className="px-5 pt-3 pb-5">
                        <div className="form-group">
                            <label htmlFor="firstName">First Name</label>
                            <Field name="firstName" type="text" className={'form-control' + (errors.firstName && touched.firstName ? ' is-invalid' : '')} />
                            <ErrorMessage name="firstName" component="div" className="invalid-feedback" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="lastName">Last Name</label>
                            <Field name="lastName" type="text" className={'form-control' + (errors.lastName && touched.lastName ? ' is-invalid' : '')} />
                            <ErrorMessage name="lastName" component="div" className="invalid-feedback" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <Field name="email" type="text" className={'form-control' + (errors.email && touched.email ? ' is-invalid' : '')} />
                            <ErrorMessage name="email" component="div" className="invalid-feedback" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <Field name="password" type="password" className={'form-control' + (errors.password && touched.password ? ' is-invalid' : '')} />
                            <ErrorMessage name="password" component="div" className="invalid-feedback" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <Field name="confirmPassword" type="password" className={'form-control' + (errors.confirmPassword && touched.confirmPassword ? ' is-invalid' : '')} />
                            <ErrorMessage name="confirmPassword" component="div" className="invalid-feedback" />
                        </div>
                        <div className="form-group">
                            <br/>
                            <button type="submit" style={{background: "blue"}} className="btn btn-sm btn-primary">Register</button>
                             
                            
                        </div>
                    </fieldset>
                    </div>
                    </Form>
                    
                )}
                
            />
            {/* <SimpleHookModal/> */}
            </>
        )
    }
}


function StModal() {
    const [isOpen, setOpen] = useState(false);
  return (
    <div className="App">
      {/* ======================Alert Modal======================== */}
      <button style={{background: "black"}} className="btn btn-sm btn-primary"
        onClick={async () => {
          await Alert('Alert text', 'Alert title');
        }}
      >
          Alert
      </button>

     {/* ======================Confirm Modal======================== */}
      <button style={{background: "green"}} className="btn btn-sm btn-primary"
        onClick={async () => {
          const result = await Confirm('Сonfirmation text', 
            'Сonfirmation title');
          
          if (result) {
            // Сonfirmation confirmed
            await Alert('Сonfirmation confirmed', 'Сonfirmation Status');
          } else {
            // Сonfirmation not confirmed
            await Alert('Сonfirmation not confirmed', 'Сonfirmation Status');
          }
        }}
      >
        Confirm
      </button>

       {/* ======================Custom Modal======================== */}

      <button style={{background: "red"}} className="btn btn-sm btn-primary"
        onClick={async () => {
          const result = await CustomDialog(<CustomDialogContent />, {
            title: 'Custom Dialog',
            showCloseIcon: true,
          });
        }}
      >
        Custom
      </button>

     {/* ======================Static Modal======================== */}

      <StaticDialog
        isOpen={isOpen}
        title="Custom static dialog"
        onAfterClose={(result) => {
          setOpen(false);
          // do something with dialog result
        }}
        >
        {/* see previous demo */}
        <CustomDialogContent />
      </StaticDialog>
      <button style={{background: "blue"}} className="btn btn-sm btn-primary"
        onClick={() => {
          setOpen(true);
        }}
      >
        Custom static
      </button>
    </div>
  );
}
export default StModal;