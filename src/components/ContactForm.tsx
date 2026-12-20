export function ContactForm() {
  const fields = [
    { label: 'Name', type: 'text', name: 'name' },
    { label: 'Phone', type: 'tel', name: 'phone' },
    { label: 'Email', type: 'email', name: 'email' },
  ];

  return (
    <form className="premium-card space-y-6 p-8 lg:p-10">
      <div className="grid gap-6 md:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block">
            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              {field.label}
            </span>
            <input
              type={field.type}
              name={field.name}
              className="w-full border border-border bg-soft-bg px-4 py-4 text-navy outline-none transition focus:border-primary"
              placeholder={`Enter your ${field.label.toLowerCase()}`}
            />
          </label>
        ))}
        <label className="block">
          <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.18em] text-muted">
            Service Required
          </span>
          <select className="w-full border border-border bg-soft-bg px-4 py-4 text-navy outline-none transition focus:border-primary">
            <option>Property Management</option>
            <option>Documentation Services</option>
            <option>Survey Services</option>
            <option>Approval Services</option>
            <option>Land Development</option>
            <option>Industrial Support</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.18em] text-muted">
          Message
        </span>
        <textarea
          rows={6}
          className="w-full border border-border bg-soft-bg px-4 py-4 text-navy outline-none transition focus:border-primary"
          placeholder="Tell us about your property, location, and the support you need."
        />
      </label>
      <button
        type="submit"
        className="button-premium border-primary bg-primary px-8 py-4 text-white hover:border-navy hover:bg-navy"
      >
        Submit Enquiry
      </button>
    </form>
  );
}
