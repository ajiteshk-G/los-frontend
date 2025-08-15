
import React, { useState, useMemo } from 'react';
import { LoanType, FormData, FormStatus, FormErrors } from './types';
import { LOAN_TYPES } from './constants';
import { Header } from './components/Header';
import { LoanTypeCard } from './components/LoanTypeCard';
import { InputField } from './components/InputField';
import { MultiFileUploadField } from './components/MultiFileUploadField';
import { Modal } from './components/Modal';
import { CheckCircleIcon, ArrowPathIcon } from './components/Icons';

const App: React.FC = () => {
  const [selectedLoan, setSelectedLoan] = useState<LoanType | null>(null);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    aadhar: '',
    pan: '',
    email: '',
    phone: '',
    city: '',
    amount: '',
    documents: [],
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required.';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required.';
    if (!/^\d{12}$/.test(formData.aadhar)) newErrors.aadhar = 'Aadhar must be 12 digits.';
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.pan.toUpperCase())) newErrors.pan = 'Enter a valid PAN number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email address.';
    if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Phone number must be 10 digits.';
    if (!formData.city.trim()) newErrors.city = 'City is required.';
    if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = 'Loan amount must be greater than 0.';
    
    if (formData.documents.length < 5) newErrors.documents = 'Please upload all 5 required documents.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (submissionError) setSubmissionError(null);
  };
  
  const handleFilesChange = (id: string, files: File[]) => {
    setFormData(prev => ({ ...prev, [id]: files }));
    if (files.length > 0 && errors.documents) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.documents;
        return newErrors;
      });
    }
    if (submissionError) setSubmissionError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      setStatus('submitting');
      setSubmissionError(null);
      
      const selectedLoanInfo = LOAN_TYPES.find(loan => loan.id === selectedLoan);
      if (!selectedLoanInfo) {
          setSubmissionError("An internal error occurred. Please select your loan type again.");
          setStatus('error');
          return;
      }
      
      const payload = {
          applicationId: `${formData.firstName}-${Date.now()}`,
          firstName: formData.firstName,
          lastName: formData.lastName,
          loanType: selectedLoanInfo.name,
          aadharNumber: formData.aadhar,
          panNumber: formData.pan.toUpperCase(),
          email: formData.email,
          phone: formData.phone,
          city: formData.city,
          amount: parseFloat(formData.amount),
      };

      try {
          const response = await fetch('https://your-service-name-1047195478355.us-central1.run.app/applications', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify(payload),
          });

          if (!response.ok) {
            throw new Error(`Server error: ${response.statusText}`);
          }
          
          setStatus('success');

      } catch (error) {
          console.error('Submission failed:', error);
          if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
            setSubmissionError('Could not connect to the server. This may be due to a network issue or a server-side CORS policy. Please contact support.');
          } else {
            setSubmissionError('An unexpected error occurred during submission. Please try again.');
          }
          setStatus('error');
      }
    }
  };

  const resetForm = () => {
    setSelectedLoan(null);
    setFormData({
      firstName: '', lastName: '', aadhar: '', pan: '', email: '', phone: '', city: '', amount: '',
      documents: [],
    });
    setErrors({});
    setStatus('idle');
    setSubmissionError(null);
  };

  const isFormComplete = useMemo(() => {
    const { firstName, lastName, aadhar, pan, email, phone, city, amount, documents } = formData;
    if (!selectedLoan) return false;

    const textFields = [firstName, lastName, aadhar, pan, email, phone, city, amount];
    if (textFields.some(f => f.trim() === '')) return false;

    if (documents.length < 5) return false;
    
    return true;
}, [formData, selectedLoan]);

  return (
    <div className="bg-sky-50 bg-dots min-h-screen flex items-center justify-center p-4 font-sans text-slate-800">
      <div className="w-full max-w-6xl mx-auto bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="hidden lg:block relative">
                <img 
                    src="https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=2070&auto=format&fit=crop" 
                    alt="Person reviewing a loan application document with a calculator"
                    className="absolute h-full w-full object-cover"
                />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <Header />
              <main className="mt-8 transition-all duration-300">
                <form onSubmit={handleSubmit} noValidate>
                  <section id="loan-type-selection">
                    <h2 className="text-xl font-semibold text-slate-800 mb-1">Choose Loan Type</h2>
                    <p className="text-slate-500 mb-5">Select the type of loan you are applying for.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {LOAN_TYPES.map(loan => (
                        <LoanTypeCard
                          key={loan.id}
                          loan={loan}
                          isSelected={selectedLoan === loan.id}
                          onSelect={() => setSelectedLoan(loan.id)}
                        />
                      ))}
                    </div>
                  </section>

                  {selectedLoan && (
                    <div className="animate-fade-in">
                      <div className="mt-8 pt-8 border-t border-slate-200">
                        <section id="applicant-details">
                          <h2 className="text-xl font-semibold text-slate-800 mb-5">Applicant Details</h2>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                            <InputField id="firstName" label="First Name" value={formData.firstName} onChange={handleInputChange} error={errors.firstName} />
                            <InputField id="lastName" label="Last Name" value={formData.lastName} onChange={handleInputChange} error={errors.lastName} />
                            <InputField id="aadhar" label="Aadhar Number" type="tel" maxLength={12} value={formData.aadhar} onChange={handleInputChange} error={errors.aadhar} />
                            <InputField id="pan" label="PAN Number" value={formData.pan} onChange={handleInputChange} error={errors.pan} className="uppercase" />
                            <InputField id="email" label="Email Address" type="email" value={formData.email} onChange={handleInputChange} error={errors.email} />
                            <InputField id="phone" label="Phone Number" type="tel" maxLength={10} value={formData.phone} onChange={handleInputChange} error={errors.phone} />
                            <InputField id="city" label="City" value={formData.city} onChange={handleInputChange} error={errors.city} />
                          </div>
                          <div className="mt-5">
                              <InputField id="amount" label="Loan Amount (₹)" type="number" placeholder="e.g., 500000" value={formData.amount} onChange={handleInputChange} error={errors.amount} />
                          </div>
                        </section>
                      </div>
                      
                      <div className="mt-8 pt-8 border-t border-slate-200">
                        <section id="document-upload">
                            <h2 className="text-xl font-semibold text-slate-800 mb-1">Upload Documents</h2>
                            <p className="text-slate-500 text-sm mb-5">Please upload the following documents: Aadhar card, PAN Card, Latest Salary Slip, Form 16, and Bank Statement (last 6 months).</p>
                            <MultiFileUploadField
                                id="documents"
                                files={formData.documents}
                                onFilesSelect={handleFilesChange}
                                error={errors.documents}
                            />
                        </section>
                      </div>

                      {submissionError && (
                        <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200" role="alert">
                          <p className="font-bold">Submission Failed</p>
                          <p className="text-sm">{submissionError}</p>
                        </div>
                      )}

                      <div className="mt-10 border-t border-slate-200 pt-6 flex justify-end">
                        <button 
                          type="submit" 
                          disabled={!isFormComplete || status === 'submitting'}
                          className="w-full sm:w-auto flex items-center justify-center bg-sky-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors disabled:bg-sky-300 disabled:cursor-not-allowed"
                        >
                          {status === 'submitting' ? (
                            <>
                                <ArrowPathIcon className="animate-spin h-5 w-5 mr-3" />
                                Submitting...
                            </>
                          ) : (
                            'Apply Now'
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </main>
            </div>
        </div>
      </div>


      <Modal isOpen={status === 'success'} onClose={resetForm}>
        <div className="text-center py-4">
          <CheckCircleIcon className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-800">Loan Submitted!</h2>
          <p className="text-slate-600 mt-2">
            Thank you, {formData.firstName}. The bank will get back to you within 1 working day.
          </p>
          <button
            onClick={resetForm}
            className="mt-8 w-full bg-sky-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
          >
            Start Another Application
          </button>
        </div>
      </Modal>

    </div>
  );
};

export default App;
