import {
  Eye,
  EyeOff,
  Globe,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Star,
  User,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import logo from '../assets/logo-dhqis2hY.jpeg';
import { ClientRecord, loadClients, saveClients } from '../data/portalStore';

const backgroundImage =
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=80';

const CLIENT_SESSION_KEY = 'kaizen_client_id';

const ratingLabels = [
  '',
  'Poor (1/5)',
  'Fair (2/5)',
  'Good (3/5)',
  'Very Good (4/5)',
  'Excellent (5/5)',
];

const feedbackCategories = [
  'General Feedback & Satisfaction',
  'Maintenance Request',
  'Inspection Update',
  'Documentation Query',
];

export function ClientLoginPage() {
  const [clientId, setClientId] = useState<string | null>(() =>
    sessionStorage.getItem(CLIENT_SESSION_KEY),
  );
  const [clients, setClients] = useState<ClientRecord[]>(() => loadClients());

  const client = clientId
    ? clients.find((item) => item.id === clientId) ?? null
    : null;

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [category, setCategory] = useState(feedbackCategories[0]);
  const [propertyName, setPropertyName] = useState('1st street');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const identifier = username.trim().toLowerCase();
    if (!identifier || !password) {
      setLoginError('Please enter both your username or email and password.');
      return;
    }

    const latestClients = loadClients();
    setClients(latestClients);
    const matched = latestClients.find(
      (item) =>
        item.username.toLowerCase() === identifier ||
        item.email.toLowerCase() === identifier ||
        item.name.toLowerCase() === identifier,
    );

    if (!matched || matched.password !== password) {
      setLoginError('Invalid username/email or password.');
      return;
    }

    sessionStorage.setItem(CLIENT_SESSION_KEY, matched.id);
    setClientId(matched.id);
    setPropertyName(matched.properties[0]?.name ?? '');
    setLoginError('');
  };

  const handleLogout = () => {
    sessionStorage.removeItem(CLIENT_SESSION_KEY);
    setClientId(null);
    setPassword('');
    setSubmittedNotice('');
  };

  const handleFeedbackSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim() || !client) return;

    const targetProperty = propertyName || client.properties[0]?.name || 'Property';
    const updatedClients = clients.map((item) =>
      item.id === client.id
        ? {
            ...item,
            feedbacks: [
              {
                id: `fb-${Date.now()}`,
                title: category,
                propertyName: targetProperty,
                message: message.trim(),
                date: new Date().toLocaleDateString('en-US', {
                  month: '2-digit',
                  day: '2-digit',
                  year: 'numeric',
                }),
                status: 'new' as const,
              },
              ...item.feedbacks,
            ],
          }
        : item,
    );
    setClients(updatedClients);
    saveClients(updatedClients);

    setFeedbackOpen(false);
    setMessage('');
    setSubmittedNotice(
      `Your ${category.toLowerCase()} for ${targetProperty} has been sent to the Kaizen team.`,
    );
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-36 pb-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-navy/65" />

      {!client ? (
        <div className="relative z-10 w-full max-w-[440px] border border-border/80 bg-[#F8FAFC] p-8 shadow-premium sm:p-10">
          <div className="text-center">
            <img
              src={logo}
              alt="Kaizen Property Services"
              className="mx-auto h-12 w-12 bg-white object-contain p-0.5"
            />
            <h1 className="mt-5 font-display text-3xl font-semibold text-navy">
              Client Portal
            </h1>
            <p className="mt-2 text-sm text-muted">
              Access your project updates &amp; media gallery
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="client-username"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/80"
              >
                Username or Email
              </label>
              <div className="relative mt-2">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/70" />
                <input
                  id="client-username"
                  type="text"
                  value={username}
                  onChange={(event) => {
                    setUsername(event.target.value);
                    setLoginError('');
                  }}
                  placeholder="Enter username or email"
                  className="w-full border border-border bg-white py-3 pl-10 pr-4 text-sm text-navy outline-none transition placeholder:text-muted/60 focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="client-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/80"
              >
                Password
              </label>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/70" />
                <input
                  id="client-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setLoginError('');
                  }}
                  placeholder="Enter password"
                  className="w-full border border-border bg-white py-3 pl-10 pr-11 text-sm text-navy outline-none transition placeholder:text-muted/60 focus:border-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted/70 transition hover:text-navy"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError ? (
              <p className="border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                {loginError}
              </p>
            ) : null}

            <button
              type="submit"
              className="button-premium w-full justify-center border-primary bg-primary py-3.5 text-white hover:border-navy hover:bg-navy"
            >
              Sign In
            </button>
          </form>
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-[960px] border border-border/80 bg-white p-7 shadow-premium sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
            <div>
              <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
                Welcome back, {client.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                <span>
                  Email:{' '}
                  <strong className="font-semibold text-navy">
                    {client.email}
                  </strong>
                </span>
                <span className="text-border">|</span>
                <span className="inline-flex items-center gap-1.5 text-navy">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  {client.phone}
                </span>
                <span className="text-border">|</span>
                <span className="inline-flex items-center gap-1.5 text-navy">
                  <Globe className="h-3.5 w-3.5 text-primary" />
                  {client.location}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="button-premium border-primary bg-primary px-4 py-2.5 text-xs tracking-[0.16em] text-white hover:border-navy hover:bg-navy"
              >
                <MessageSquare className="h-4 w-4" />
                Send Feedback
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="button-premium border-border bg-white px-4 py-2.5 text-xs tracking-[0.16em] text-navy hover:border-navy"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>

          {submittedNotice ? (
            <div className="mt-6 border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
              {submittedNotice}
            </div>
          ) : null}

          <div className="mt-6 space-y-4">
            {client.properties.map((property) => (
              <div
                key={property.id}
                className="border border-border/80 bg-[#F8FAFC] p-6"
              >
                <p className="flex items-center gap-2.5 text-sm font-semibold text-navy">
                  <MapPin className="h-4 w-4 text-primary" />
                  {property.name}
                </p>
                {property.media.length > 0 ? (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {property.media.map((item) => (
                      <div
                        key={item.id}
                        className="overflow-hidden border border-border bg-white"
                      >
                        {item.type === 'video' ? (
                          <video
                            src={item.url}
                            controls
                            className="h-36 w-full bg-navy object-cover"
                          />
                        ) : (
                          <img
                            src={item.url}
                            alt={item.caption}
                            className="h-36 w-full object-cover"
                          />
                        )}
                        <div className="p-3">
                          <p className="font-display text-sm text-navy">
                            {item.caption}
                          </p>
                          <p className="mt-1 text-[11px] text-muted">
                            {item.date}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-primary/20 bg-[#EEF2FF]/60 p-5">
            <div className="flex items-start gap-3">
              <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold text-navy">
                  Have questions, feedback, or a service request?
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Need an inspection update, have a maintenance query, or want to
                  share feedback with our NRI management team?
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className="button-premium shrink-0 border-primary bg-primary px-4 py-2.5 text-xs tracking-[0.16em] text-white hover:border-navy hover:bg-navy"
            >
              <MessageSquare className="h-4 w-4" />
              Submit Feedback
            </button>
          </div>
        </div>
      )}

      {feedbackOpen && client ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 px-4">
          <div className="relative w-full max-w-[520px] border border-border bg-white p-7 shadow-premium sm:p-9">
            <button
              type="button"
              onClick={() => setFeedbackOpen(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 text-muted transition hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              <MessageSquare className="h-3.5 w-3.5" />
              Client Portal
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy">
              Send Feedback / Request
            </h2>
            <p className="mt-1.5 text-xs leading-5 text-muted">
              Share your comments, maintenance requests, or questions regarding
              your property with the Kaizen team.
            </p>

            <form onSubmit={handleFeedbackSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full border border-border bg-white px-3.5 py-2.5 text-sm text-navy outline-none focus:border-primary"
                >
                  {feedbackCategories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                  Regarding Property
                </label>
                <select
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  className="mt-1.5 w-full border border-border bg-white px-3.5 py-2.5 text-sm text-navy outline-none focus:border-primary"
                >
                  {client.properties.map((prop) => (
                    <option key={prop.id} value={prop.name}>
                      {prop.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                  Experience Rating
                </span>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} out of 5`}
                        className="transition hover:scale-110"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            value <= rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-border'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-muted">
                    {ratingLabels[rating]}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                  Your Message / Request *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Please share any feedback, questions, or specific service requests..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full border border-border px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setFeedbackOpen(false)}
                  className="button-premium border-border bg-white px-5 py-2.5 text-xs tracking-[0.16em] text-navy hover:border-navy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="button-premium border-primary bg-primary px-5 py-2.5 text-xs tracking-[0.16em] text-white hover:border-navy hover:bg-navy disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </section>
  );
}
