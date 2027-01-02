import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import TurnstileWidget from '../components/TurnstileWidget';
import { estimateAPI, validateEstimateForm } from '../services/estimateAPI';
import { API_ERRORS, SUCCESS_MESSAGES } from '../config/api';
import { ScrollReveal } from '../components/Animations';

export default function Estimate() {
  const { t, i18n } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [isOtherLocation, setIsOtherLocation] = useState(false);

  const getLocalizedPath = (path) => {
    return i18n.language === 'es' ? `/es${path === '/' ? '' : path}` : path;
  };

  const preferReducedMotion = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  const services = [
    { value: 'interior', label: i18n.language === 'es' ? 'Pintura Interior' : 'Interior Painting' },
    { value: 'exterior', label: i18n.language === 'es' ? 'Pintura Exterior' : 'Exterior Painting' },
    { value: 'residential', label: i18n.language === 'es' ? 'Pintura Residencial' : 'Residential Painting' },
    { value: 'commercial', label: i18n.language === 'es' ? 'Pintura Comercial' : 'Commercial Painting' },
    { value: 'surface-prep', label: i18n.language === 'es' ? 'Preparación de Superficies' : 'Surface Preparation' },
    { value: 'drywall', label: i18n.language === 'es' ? 'Drywall' : 'Drywall' },
    { value: 'other', label: i18n.language === 'es' ? 'Otro' : 'Other' },
  ];

  const locations = [
    'Spanaway',
    'Puyallup',
    'Graham',
    'Tacoma',
    'Renton',
    'Auburn',
    'University Place',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus(null);
    setFormErrors({});

    const formElement = e.target;
    const formData = {
      name: formElement.name.value,
      companyName: formElement.companyName?.value || '',
      service: formElement.service.value,
      customService: formElement.customService?.value || '',
      phone: formElement.phone.value,
      location: formElement.location.value,
      customLocation: formElement.customLocation?.value || '',
      projectType: formElement.projectType.value,
      website: formElement.website?.value || '', // honeypot
      preferredContact: formElement.preferredContact?.value || 'phone',
      additionalNotes: formElement.additionalNotes?.value || '',
      captchaToken: captchaToken,
    };

    try {
      // Validate form
      const validation = validateEstimateForm(formData);
      if (!validation.isValid) {
        setFormErrors(validation.errors);
        setSubmissionStatus({
          type: 'error',
          message: API_ERRORS.VALIDATION_ERROR,
        });
        setIsSubmitting(false);
        return;
      }

      // Submit to API
      const response = await estimateAPI.submitEstimate(formData);

      setSubmissionStatus({
        type: 'success',
        message: SUCCESS_MESSAGES.ESTIMATE_SUBMITTED,
      });

      // Reset form
      formElement.reset();
      setIsOtherLocation(false);
      setCaptchaToken(null);

      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSubmissionStatus(null);
      }, 5000);
    } catch (error) {
      setSubmissionStatus({
        type: 'error',
        message: error.message || API_ERRORS.SUBMISSION_ERROR,
      });

      if (error.errors) {
        setFormErrors(error.errors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 py-16">
        <ScrollReveal>
          <h1 className="text-4xl font-bold text-white mb-2">
            {i18n.language === 'es' ? 'Cotización Gratis' : 'Free Estimate'}
          </h1>
          <p className="text-blue-200 mb-8">
            {i18n.language === 'es'
              ? 'Rellena el formulario a continuación para recibir una cotización gratis de nuestros servicios de pintura.'
              : 'Fill out the form below to receive a free estimate for our painting services.'}
          </p>
        </ScrollReveal>

        {/* Status Messages */}
        {submissionStatus && (
          <motion.div
            initial={!preferReducedMotion ? { opacity: 0, y: -10 } : { opacity: 1 }}
            animate={!preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
            className={`mb-6 p-4 rounded-lg ${
              submissionStatus.type === 'success'
                ? 'bg-green-500/15 border border-green-500 text-green-400'
                : 'bg-red-500/15 border border-red-400 text-red-200'
            }`}
          >
            {submissionStatus.message}
          </motion.div>
        )}

        {/* Estimate Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={!preferReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1 }}
          whileInView={!preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
          transition={!preferReducedMotion ? { duration: 0.6 } : {}}
          viewport={{ once: true }}
          className="bg-navy-800 border border-blue-200/20 rounded-xl p-8 space-y-6"
        >
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
              {i18n.language === 'es' ? 'Nombre *' : 'Name *'}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className={`w-full px-4 py-2 bg-navy-950 text-white placeholder-blue-200/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 ${
                formErrors.name ? 'border-red-500' : 'border-blue-200/30'
              }`}
              placeholder={i18n.language === 'es' ? 'Tu nombre' : 'Your name'}
            />
            {formErrors.name && <p className="text-red-600 text-sm mt-1">{formErrors.name}</p>}
          </div>

          {/* Company Name Field */}
          <div>
            <label htmlFor="companyName" className="block text-sm font-semibold text-white mb-2">
              {i18n.language === 'es' ? 'Nombre de Empresa (Opcional)' : 'Company Name (Optional)'}
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              className="w-full px-4 py-2 bg-navy-950 text-white placeholder-blue-200/50 border border-blue-200/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder={i18n.language === 'es' ? 'Nombre de tu empresa' : 'Your company name'}
            />
          </div>

          {/* Service Selection */}
          <div>
            <label htmlFor="service" className="block text-sm font-semibold text-white mb-2">
              {i18n.language === 'es' ? 'Servicio Requerido *' : 'Service Needed *'}
            </label>
            <select
              id="service"
              name="service"
              required
              className={`w-full px-4 py-2 bg-navy-950 text-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 ${
                formErrors.service ? 'border-red-500' : 'border-blue-200/30'
              }`}
            >
              <option value="">
                {i18n.language === 'es' ? 'Selecciona un servicio' : 'Select a service'}
              </option>
              {services.map((service) => (
                <option key={service.value} value={service.value}>
                  {service.label}
                </option>
              ))}
            </select>
            {formErrors.service && <p className="text-red-600 text-sm mt-1">{formErrors.service}</p>}
          </div>

          {/* Custom Service Field */}
          <div>
            <label htmlFor="customService" className="block text-sm font-semibold text-white mb-2">
              {i18n.language === 'es' ? 'Describe tu proyecto (Requerido si seleccionaste "Otro")' : 'Describe your project (Required if "Other" selected)'}
            </label>
            <textarea
              id="customService"
              name="customService"
              rows="3"
              className={`w-full px-4 py-2 bg-navy-950 text-white placeholder-blue-200/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 resize-none ${
                formErrors.customService ? 'border-red-500' : 'border-blue-200/30'
              }`}
              placeholder={i18n.language === 'es' ? 'Describe tu proyecto...' : 'Describe your project...'}
            />
            {formErrors.customService && <p className="text-red-600 text-sm mt-1">{formErrors.customService}</p>}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
              {i18n.language === 'es' ? 'Número de Teléfono *' : 'Phone Number *'}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              className={`w-full px-4 py-2 bg-navy-950 text-white placeholder-blue-200/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 ${
                formErrors.phone ? 'border-red-500' : 'border-blue-200/30'
              }`}
              placeholder={i18n.language === 'es' ? '(253) 571-8426' : '(253) 571-8426'}
            />
            {formErrors.phone && <p className="text-red-600 text-sm mt-1">{formErrors.phone}</p>}
          </div>

          {/* Project Location */}
          <div>
            <label htmlFor="location" className="block text-sm font-semibold text-white mb-2">
              {i18n.language === 'es' ? 'Ubicación del Proyecto *' : 'Project Location *'}
            </label>
            <select
              id="location"
              name="location"
              required
              onChange={(e) => setIsOtherLocation(e.target.value === 'Other')}
              className={`w-full px-4 py-2 bg-navy-950 text-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 ${
                formErrors.location ? 'border-red-500' : 'border-blue-200/30'
              }`}
            >
              <option value="">
                {i18n.language === 'es' ? 'Selecciona una ubicación' : 'Select a location'}
              </option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
              <option value="Other">{i18n.language === 'es' ? 'Otra' : 'Other'}</option>
            </select>
            {isOtherLocation && (
              <input
                id="customLocation"
                name="customLocation"
                type="text"
                required
                maxLength={100}
                placeholder={i18n.language === 'es' ? 'Escribe la ubicación' : 'Type the location'}
                className={`w-full mt-3 px-4 py-2 bg-navy-950 text-white placeholder-blue-200/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 ${
                  formErrors.customLocation ? 'border-red-500' : 'border-blue-200/30'
                }`}
              />
            )}
            {formErrors.location && <p className="text-red-600 text-sm mt-1">{formErrors.location}</p>}
            {formErrors.customLocation && <p className="text-red-600 text-sm mt-1">{formErrors.customLocation}</p>}
          </div>

          {/* Project Type */}
          <div>
            <label className="block text-sm font-semibold text-white mb-3">
              {i18n.language === 'es' ? 'Tipo de Proyecto *' : 'Project Type *'}
            </label>
            <div className="space-y-2">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="projectType"
                  value="residential"
                  required
                  className="w-4 h-4 accent-green-500 focus:ring-green-400"
                />
                <span className="ml-2 text-blue-200">
                  {i18n.language === 'es' ? 'Residencial' : 'Residential'}
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="projectType"
                  value="commercial"
                  className="w-4 h-4 accent-green-500 focus:ring-green-400"
                />
                <span className="ml-2 text-blue-200">
                  {i18n.language === 'es' ? 'Comercial' : 'Commercial'}
                </span>
              </label>
            </div>
            {formErrors.projectType && <p className="text-red-600 text-sm mt-1">{formErrors.projectType}</p>}
          </div>

          {/* Preferred Contact Method */}
          <div>
            <label htmlFor="preferredContact" className="block text-sm font-semibold text-white mb-2">
              {i18n.language === 'es' ? 'Método de Contacto Preferido' : 'Preferred Contact Method'}
            </label>
            <select
              id="preferredContact"
              name="preferredContact"
              className="w-full px-4 py-2 bg-navy-950 text-white border border-blue-200/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="phone">
                {i18n.language === 'es' ? 'Teléfono' : 'Phone'}
              </option>
              <option value="sms">SMS</option>
              <option value="both">
                {i18n.language === 'es' ? 'Ambos' : 'Both'}
              </option>
            </select>
          </div>

          {/* Additional Notes */}
          <div>
            <label htmlFor="additionalNotes" className="block text-sm font-semibold text-white mb-2">
              {i18n.language === 'es' ? 'Notas Adicionales' : 'Additional Notes'}
            </label>
            <textarea
              id="additionalNotes"
              name="additionalNotes"
              rows="3"
              className="w-full px-4 py-2 bg-navy-950 text-white placeholder-blue-200/50 border border-blue-200/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
              placeholder={i18n.language === 'es' ? 'Información adicional sobre tu proyecto...' : 'Any additional details about your project...'}
            />
          </div>

          {/* Honeypot Field (hidden from users) */}
          <input
            type="text"
            name="website"
            style={{ display: 'none' }}
            tabIndex="-1"
            autoComplete="off"
          />

          {/* Turnstile Widget */}
          <TurnstileWidget
            onTokenReceived={setCaptchaToken}
            onError={(error) => {
              setFormErrors({ ...formErrors, captcha: error });
            }}
          />

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={!preferReducedMotion ? { scale: 1.02 } : {}}
            whileTap={!preferReducedMotion ? { scale: 0.98 } : {}}
            className="w-full px-6 py-3 bg-green-500 text-navy-950 font-semibold rounded-lg hover:bg-green-400 disabled:bg-blue-200/30 disabled:text-blue-200 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting
              ? i18n.language === 'es'
                ? 'Enviando...'
                : 'Submitting...'
              : i18n.language === 'es'
                ? 'Solicitar Cotización'
                : 'Request Estimate'}
          </motion.button>

          <p className="text-sm text-blue-200 text-center">
            {i18n.language === 'es'
              ? 'Responderemos a tu solicitud dentro de 24 horas.'
              : 'We\'ll respond to your request within 24 hours.'}
          </p>
        </motion.form>

        {/* Info Box */}
        <motion.div
          initial={!preferReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1 }}
          whileInView={!preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
          transition={!preferReducedMotion ? { delay: 0.3, duration: 0.6 } : {}}
          viewport={{ once: true }}
          className="mt-8 p-4 bg-navy-800 border-l-4 border-green-500 rounded"
        >
          <p className="text-blue-200 text-sm">
            <strong className="text-white">
              {i18n.language === 'es'
                ? 'Protección:'
                : 'Protection:'}
            </strong>{' '}
            {i18n.language === 'es'
              ? 'Este formulario está protegido contra bots con Cloudflare Turnstile. SMS se enviará a (253) 571-8426.'
              : 'This form is protected against bots with Cloudflare Turnstile. SMS will be sent to (253) 571-8426.'}
          </p>
        </motion.div>
      </div>
    </main>
  );
}
