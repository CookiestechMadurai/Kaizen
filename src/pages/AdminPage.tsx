import {
  Camera,
  Eye,
  EyeOff,
  Globe,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  Pencil,
  Phone,
  Plus,
  Trash2,
  User,
  UserPlus,
  Video,
  X,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import logo from '../assets/logo-dhqis2hY.jpeg';
import {
  ClientRecord,
  MediaItem,
  MediaType,
  PropertyItem,
  loadClients,
  saveClients,
} from '../data/portalStore';
import { uploadKaizenMedia } from '../lib/firebase';

const ADMIN_SESSION_KEY = 'kaizen_admin_logged_in';
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'kaizen@2026';

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true',
  );
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<'properties' | 'inquiries'>('properties');
  const [clients, setClients] = useState<ClientRecord[]>(() => loadClients());
  const [selectedClientId, setSelectedClientId] = useState<string>(
    () => loadClients()[0]?.id ?? '',
  );
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(
    () => loadClients()[0]?.properties[0]?.id ?? '',
  );

  const [revealSelectedPassword, setRevealSelectedPassword] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [editedPassword, setEditedPassword] = useState('');

  useEffect(() => {
    saveClients(clients);
  }, [clients]);

  const [modalMode, setModalMode] = useState<'client' | 'media' | null>(null);
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [showClientPassword, setShowClientPassword] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    username: '',
    password: '',
    propertyAddress: '',
  });
  const [newPropertyName, setNewPropertyName] = useState('');

  const [mediaPropertyId, setMediaPropertyId] = useState('');
  const [mediaType, setMediaType] = useState<MediaType>('photo');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaDescription, setMediaDescription] = useState('');
  const [isUploadingMedia, setIsUploadingMedia] = useState(false);
  const [mediaError, setMediaError] = useState('');

  const selectedClient =
    clients.find((client) => client.id === selectedClientId) ?? clients[0];
  const selectedProperty =
    selectedClient?.properties.find((prop) => prop.id === selectedPropertyId) ??
    selectedClient?.properties[0];

  const allFeedbacks = clients.flatMap((client) =>
    client.feedbacks.map((feedback) => ({
      ...feedback,
      clientId: client.id,
      clientName: client.name,
      clientEmail: client.email,
    })),
  );
  const newInquiryCount = allFeedbacks.filter((item) => item.status === 'new').length;

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (username.trim() !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      setLoginError('Invalid admin username or password.');
      return;
    }
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    setIsAuthenticated(true);
    setLoginError('');
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setIsAuthenticated(false);
    setPassword('');
  };

  const handleSelectClient = (client: ClientRecord) => {
    setSelectedClientId(client.id);
    setSelectedPropertyId(client.properties[0]?.id ?? '');
    setIsAddingProperty(false);
    setNewPropertyName('');
    setRevealSelectedPassword(false);
    setIsEditingPassword(false);
    setEditedPassword('');
  };

  const handleSavePassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editedPassword.trim() || !selectedClient) return;
    setClients((current) =>
      current.map((client) =>
        client.id === selectedClient.id
          ? { ...client, password: editedPassword.trim() }
          : client,
      ),
    );
    setIsEditingPassword(false);
    setEditedPassword('');
  };

  const openUploadModal = () => {
    setMediaPropertyId(selectedProperty?.id ?? selectedClient?.properties[0]?.id ?? '');
    setMediaType('photo');
    setMediaUrl('');
    setMediaFile(null);
    setMediaDescription('');
    setMediaError('');
    setModalMode('media');
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setMediaFile(file);
    setMediaError('');
  };

  const handleAddClient = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newClient.name.trim() || !newClient.email.trim()) return;

    const propertyId = `prop-${Date.now()}`;
    const resolvedUsername =
      newClient.username.trim() ||
      newClient.name.trim().toLowerCase().replace(/\s+/g, '_');
    const created: ClientRecord = {
      id: `client-${Date.now()}`,
      name: newClient.name.trim(),
      email: newClient.email.trim(),
      username: resolvedUsername,
      password: newClient.password.trim() || `${resolvedUsername}123`,
      phone: newClient.phone.trim() || '+91 90252 78888',
      location: newClient.country.trim() || 'India',
      properties: newClient.propertyAddress.trim()
        ? [{ id: propertyId, name: newClient.propertyAddress.trim(), media: [] }]
        : [],
      feedbacks: [],
    };

    setClients((current) => [created, ...current]);
    setSelectedClientId(created.id);
    setSelectedPropertyId(created.properties[0]?.id ?? '');
    setNewClient({
      name: '',
      email: '',
      phone: '',
      country: '',
      username: '',
      password: '',
      propertyAddress: '',
    });
    setShowClientPassword(false);
    setModalMode(null);
  };

  const handleAddProperty = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newPropertyName.trim() || !selectedClient) return;

    const createdProperty: PropertyItem = {
      id: `prop-${Date.now()}`,
      name: newPropertyName.trim(),
      media: [],
    };

    setClients((current) =>
      current.map((client) =>
        client.id === selectedClient.id
          ? { ...client, properties: [...client.properties, createdProperty] }
          : client,
      ),
    );
    setSelectedPropertyId(createdProperty.id);
    setNewPropertyName('');
    setIsAddingProperty(false);
  };

  const handleUploadMedia = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const targetPropertyId = mediaPropertyId || selectedProperty?.id;
    if (!selectedClient || !targetPropertyId) return;

    if (!mediaFile && !mediaUrl.trim()) {
      setMediaError('Please paste a media URL or choose a file from your computer.');
      return;
    }

    setIsUploadingMedia(true);
    setMediaError('');

    try {
      const resolvedUrl = mediaFile
        ? await uploadKaizenMedia(mediaFile, selectedClient.id, targetPropertyId)
        : mediaUrl.trim();

      const formattedDate = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
      });

      const createdMedia: MediaItem = {
        id: `media-${Date.now()}`,
        type: mediaType,
        caption: mediaDescription.trim() || 'Property update',
        url: resolvedUrl,
        date: formattedDate,
      };

      setClients((current) =>
        current.map((client) =>
          client.id === selectedClient.id
            ? {
                ...client,
                properties: client.properties.map((prop) =>
                  prop.id === targetPropertyId
                    ? { ...prop, media: [createdMedia, ...prop.media] }
                    : prop,
                ),
              }
            : client,
        ),
      );
      setSelectedPropertyId(targetPropertyId);
      setMediaUrl('');
      setMediaFile(null);
      setMediaDescription('');
      setModalMode(null);
    } catch (error) {
      setMediaError(
        error instanceof Error
          ? error.message
          : 'Failed to upload media to Firebase Storage.',
      );
    } finally {
      setIsUploadingMedia(false);
    }
  };

  const handleFeedbackStatusForClient = (
    clientId: string,
    feedbackId: string,
    status: 'reviewed' | 'resolved',
  ) => {
    setClients((current) =>
      current.map((client) =>
        client.id === clientId
          ? {
              ...client,
              feedbacks: client.feedbacks.map((item) =>
                item.id === feedbackId ? { ...item, status } : item,
              ),
            }
          : client,
      ),
    );
  };

  const handleFeedbackStatus = (
    feedbackId: string,
    status: 'reviewed' | 'resolved',
  ) => {
    if (!selectedClient) return;
    handleFeedbackStatusForClient(selectedClient.id, feedbackId, status);
  };

  const handleDeleteFeedback = (feedbackId: string) => {
    if (!selectedClient) return;
    setClients((current) =>
      current.map((client) =>
        client.id === selectedClient.id
          ? {
              ...client,
              feedbacks: client.feedbacks.filter((item) => item.id !== feedbackId),
            }
          : client,
      ),
    );
  };

  if (!isAuthenticated) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-white px-4 pt-36 pb-20">
        <div className="w-full max-w-[440px] border border-border/80 bg-white p-8 shadow-premium sm:p-10">
          <div className="text-center">
            <img
              src={logo}
              alt="Kaizen Property Services"
              className="mx-auto h-12 w-12 object-contain"
            />
            <h1 className="mt-5 font-display text-3xl font-semibold text-navy">
              Admin Portal
            </h1>
            <p className="mt-2 text-sm text-muted">
              Sign in to manage clients and property media
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/80"
              >
                Username
              </label>
              <div className="relative mt-2">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/70" />
                <input
                  id="admin-username"
                  type="text"
                  value={username}
                  onChange={(event) => {
                    setUsername(event.target.value);
                    setLoginError('');
                  }}
                  placeholder="Enter username"
                  className="w-full border border-border bg-[#EEF2FF]/60 py-3 pl-10 pr-4 text-sm text-navy outline-none transition placeholder:text-muted/60 focus:border-primary focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/80"
              >
                Password
              </label>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/70" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setLoginError('');
                  }}
                  placeholder="Enter password"
                  className="w-full border border-border bg-[#EEF2FF]/60 py-3 pl-10 pr-11 text-sm text-navy outline-none transition placeholder:text-muted/60 focus:border-primary focus:bg-white"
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
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F8FAFC] pt-36 pb-20">
      <div className="container-shell">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
          <div>
            <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-muted">
              Manage clients, properties, and media updates
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setModalMode('client')}
              className="button-premium border-primary bg-white px-4 py-2.5 text-xs tracking-[0.16em] text-primary hover:bg-primary hover:text-white"
            >
              <UserPlus className="h-4 w-4" />
              Add Client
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

        <div className="mt-6 flex flex-wrap gap-8 border-b border-border">
          <button
            type="button"
            onClick={() => setActiveTab('properties')}
            className={`flex items-center gap-2 border-b-2 pb-3 text-xs font-semibold uppercase tracking-[0.16em] transition ${
              activeTab === 'properties'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-navy'
            }`}
          >
            Properties &amp; Clients
            <span className="rounded bg-soft-bg px-2 py-0.5 text-[11px] text-navy">
              {clients.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`flex items-center gap-2 border-b-2 pb-3 text-xs font-semibold uppercase tracking-[0.16em] transition ${
              activeTab === 'inquiries'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-navy'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Client Feedback &amp; Inquiries
            {newInquiryCount > 0 ? (
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-white">
                {newInquiryCount} NEW
              </span>
            ) : null}
          </button>
        </div>

        {activeTab === 'properties' ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                Clients
              </p>
              {clients.length > 0 ? (
                <div className="mt-3 space-y-2.5">
                  {clients.map((client) => {
                    const isSelected = client.id === selectedClient?.id;
                    return (
                      <button
                        key={client.id}
                        type="button"
                        onClick={() => handleSelectClient(client)}
                        className={`w-full border p-4 text-left transition ${
                          isSelected
                            ? 'border-primary bg-primary/5'
                            : 'border-border bg-white hover:border-navy/30'
                        }`}
                      >
                        <p
                          className={`text-sm font-semibold ${
                            isSelected ? 'text-primary' : 'text-navy'
                          }`}
                        >
                          {client.name}
                        </p>
                        <p
                          className={`mt-1 truncate text-xs ${
                            isSelected ? 'text-primary/80' : 'text-muted'
                          }`}
                        >
                          {client.email}
                        </p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-3 border border-border bg-white p-5 text-xs italic text-muted">
                  No clients added yet.
                </div>
              )}
            </div>

            {selectedClient ? (
              <div className="space-y-6">
                <div className="border border-border bg-white p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-3xl font-semibold text-navy">
                        {selectedClient.name}
                      </h2>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                        <span>
                          Email:{' '}
                          <strong className="font-semibold text-navy">
                            {selectedClient.email}
                          </strong>
                        </span>
                        <span className="text-border">|</span>
                        <span>
                          Username:{' '}
                          <strong className="font-semibold text-navy">
                            {selectedClient.username}
                          </strong>
                        </span>
                        <span className="text-border">|</span>
                        <span className="inline-flex items-center gap-1.5 text-navy">
                          <Phone className="h-3.5 w-3.5 text-muted" />
                          {selectedClient.phone}
                        </span>
                        <span className="text-border">|</span>
                        <span className="inline-flex items-center gap-1.5 text-navy">
                          <Globe className="h-3.5 w-3.5 text-muted" />
                          {selectedClient.location}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                        <span className="inline-flex items-center gap-1.5 text-muted">
                          <Lock className="h-3.5 w-3.5 text-muted" />
                          Portal Password:
                        </span>
                        {isEditingPassword ? (
                          <form
                            onSubmit={handleSavePassword}
                            className="flex items-center gap-2"
                          >
                            <input
                              type="text"
                              required
                              autoFocus
                              value={editedPassword}
                              onChange={(e) => setEditedPassword(e.target.value)}
                              placeholder="New password"
                              className="border border-border bg-white px-2.5 py-1 text-xs text-navy outline-none focus:border-primary"
                            />
                            <button
                              type="submit"
                              className="bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-primary"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setIsEditingPassword(false);
                                setEditedPassword('');
                              }}
                              aria-label="Cancel password edit"
                              className="text-muted transition hover:text-navy"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </form>
                        ) : (
                          <div className="flex items-center gap-2.5">
                            <code className="border border-border/70 bg-soft-bg px-2 py-0.5 font-mono text-xs text-navy">
                              {revealSelectedPassword
                                ? selectedClient.password
                                : '••••••••'}
                            </code>
                            <button
                              type="button"
                              onClick={() => setRevealSelectedPassword((c) => !c)}
                              aria-label={
                                revealSelectedPassword
                                  ? 'Hide client password'
                                  : 'Show client password'
                              }
                              className="inline-flex items-center gap-1 text-muted transition hover:text-navy"
                            >
                              {revealSelectedPassword ? (
                                <EyeOff className="h-3.5 w-3.5" />
                              ) : (
                                <Eye className="h-3.5 w-3.5" />
                              )}
                              <span>{revealSelectedPassword ? 'Hide' : 'Show'}</span>
                            </button>
                            <span className="text-border">|</span>
                            <button
                              type="button"
                              onClick={() => {
                                setEditedPassword(selectedClient.password);
                                setIsEditingPassword(true);
                              }}
                              className="inline-flex items-center gap-1 font-semibold text-primary transition hover:text-navy"
                            >
                              <Pencil className="h-3 w-3" />
                              Edit
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={openUploadModal}
                      disabled={!selectedProperty}
                      className="button-premium border-primary bg-primary px-4 py-2.5 text-xs tracking-[0.16em] text-white hover:border-navy hover:bg-navy disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Camera className="h-4 w-4" />
                      Upload Media
                    </button>
                  </div>

                  <div className="mt-6 border-t border-border pt-5">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Properties Managed
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsAddingProperty(true)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:text-navy"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add Property
                      </button>
                    </div>

                    {isAddingProperty ? (
                      <form
                        onSubmit={handleAddProperty}
                        className="mt-3 flex items-center gap-2.5 border border-border/60 bg-soft-bg p-3"
                      >
                        <input
                          type="text"
                          required
                          autoFocus
                          placeholder="Enter full property address"
                          value={newPropertyName}
                          onChange={(e) => setNewPropertyName(e.target.value)}
                          className="flex-1 border border-border bg-white px-3.5 py-2 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                        />
                        <button
                          type="submit"
                          className="bg-navy px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-primary"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsAddingProperty(false);
                            setNewPropertyName('');
                          }}
                          aria-label="Cancel adding property"
                          className="p-1.5 text-muted transition hover:text-navy"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </form>
                    ) : null}

                    {selectedClient.properties.length > 0 ? (
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {selectedClient.properties.map((property) => {
                          const active = property.id === selectedProperty?.id;
                          return (
                            <button
                              key={property.id}
                              type="button"
                              onClick={() => setSelectedPropertyId(property.id)}
                              className={`flex items-center gap-2.5 border px-4 py-3 text-left text-sm transition ${
                                active
                                  ? 'border-primary/40 bg-primary/5 font-semibold text-navy'
                                  : 'border-border bg-white text-muted hover:border-navy/30 hover:text-navy'
                              }`}
                            >
                              <MapPin className="h-4 w-4 shrink-0 text-primary" />
                              {property.name}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="mt-3 border border-border/60 bg-soft-bg px-4 py-3 text-xs italic text-muted">
                        No properties assigned to this client yet.
                      </p>
                    )}
                  </div>
                </div>

                <div className="border border-border bg-white p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Uploaded Media
                  </p>
                  {selectedProperty ? (
                    <>
                      <p className="mt-3 flex items-center gap-2 font-display text-lg italic text-navy">
                        <MapPin className="h-4 w-4 text-primary" />
                        {selectedProperty.name}
                      </p>
                      {selectedProperty.media.length > 0 ? (
                        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {selectedProperty.media.map((item) => (
                            <div
                              key={item.id}
                              className="overflow-hidden border border-border bg-white"
                            >
                              <div className="relative">
                                {item.type === 'video' ? (
                                  <video
                                    src={item.url}
                                    controls
                                    className="h-40 w-full bg-navy object-cover"
                                  />
                                ) : (
                                  <img
                                    src={item.url}
                                    alt={item.caption}
                                    className="h-40 w-full object-cover"
                                  />
                                )}
                                <span className="absolute left-2.5 top-2.5 bg-navy/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                                  {item.type}
                                </span>
                              </div>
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
                      ) : (
                        <div className="mt-4 border border-border/60 bg-soft-bg px-4 py-5 text-xs italic text-muted">
                          No media uploaded for this property yet.
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="mt-4 border border-border/60 bg-soft-bg px-4 py-5 text-xs italic text-muted">
                      Select or add a property to view uploaded media.
                    </div>
                  )}
                </div>

                <div className="border border-border bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy">
                      <MessageSquare className="h-3.5 w-3.5 text-primary" />
                      Feedbacks &amp; Requests From {selectedClient.name.toUpperCase()} (
                      {selectedClient.feedbacks.length})
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('inquiries')}
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition hover:text-navy"
                    >
                      View in Feedback Inbox &rarr;
                    </button>
                  </div>

                  {selectedClient.feedbacks.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      {selectedClient.feedbacks.map((item) => (
                        <div
                          key={item.id}
                          className="border border-border p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              {item.status === 'new' ? (
                                <span className="bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                                  New
                                </span>
                              ) : item.status === 'reviewed' ? (
                                <span className="bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
                                  Reviewed
                                </span>
                              ) : (
                                <span className="bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                                  Resolved
                                </span>
                              )}
                              <span className="font-semibold text-navy">
                                {item.title}
                              </span>
                              <span className="text-muted">• {item.propertyName}</span>
                            </div>
                            <span className="text-[11px] text-muted">{item.date}</span>
                          </div>

                          <div className="mt-3 border border-border/60 bg-soft-bg px-3.5 py-2.5 text-xs text-navy">
                            &ldquo;{item.message}&rdquo;
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => handleFeedbackStatus(item.id, 'reviewed')}
                                className="text-primary transition hover:text-navy"
                              >
                                Mark Reviewed
                              </button>
                              <span className="text-border">|</span>
                              <button
                                type="button"
                                onClick={() => handleFeedbackStatus(item.id, 'resolved')}
                                className="text-emerald-700 transition hover:text-emerald-900"
                              >
                                Mark Resolved
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteFeedback(item.id)}
                              className="inline-flex items-center gap-1 normal-case tracking-normal text-muted transition hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 border border-border/60 bg-soft-bg px-4 py-5 text-xs italic text-muted">
                      No feedback or requests submitted by {selectedClient.name} yet.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="border border-border bg-white p-10 text-center">
                <p className="font-display text-2xl font-semibold text-navy">
                  No Clients Yet
                </p>
                <p className="mt-2 text-sm text-muted">
                  Click &ldquo;Add Client&rdquo; above to create your first client
                  account and manage their properties.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {allFeedbacks.length > 0 ? (
              allFeedbacks.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="flex flex-wrap items-start justify-between gap-4 border border-border bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="text-base font-semibold text-navy">
                        {inquiry.clientName}
                      </p>
                      {inquiry.status === 'new' ? (
                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                          New
                        </span>
                      ) : inquiry.status === 'reviewed' ? (
                        <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-primary">
                          Reviewed
                        </span>
                      ) : (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                          Resolved
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {inquiry.clientEmail} • {inquiry.propertyName} • {inquiry.date}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-navy">
                      {inquiry.title}
                    </p>
                    <p className="mt-1 text-sm text-muted">{inquiry.message}</p>
                  </div>
                  {inquiry.status === 'new' ? (
                    <button
                      type="button"
                      onClick={() =>
                        handleFeedbackStatusForClient(
                          inquiry.clientId,
                          inquiry.id,
                          'reviewed',
                        )
                      }
                      className="border border-border px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-primary hover:text-primary"
                    >
                      Mark Reviewed
                    </button>
                  ) : null}
                </div>
              ))
            ) : (
              <div className="border border-border bg-white p-10 text-center text-sm italic text-muted">
                No client feedback or inquiries yet.
              </div>
            )}
          </div>
        )}
      </div>

      {modalMode ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 px-4">
          <div
            className={`relative w-full border border-border bg-white p-7 shadow-premium sm:p-9 ${
              modalMode === 'client' ? 'max-w-[540px]' : 'max-w-[460px]'
            }`}
          >
            <button
              type="button"
              onClick={() => setModalMode(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 text-muted transition hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>

            {modalMode === 'client' ? (
              <>
                <h3 className="font-display text-3xl font-semibold text-navy">
                  Add New Client
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Create a client account with portal login credentials.
                </p>

                <form onSubmit={handleAddClient} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={newClient.name}
                        onChange={(e) =>
                          setNewClient({ ...newClient, name: e.target.value })
                        }
                        className="mt-1.5 w-full border border-border px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={newClient.email}
                        onChange={(e) =>
                          setNewClient({ ...newClient, email: e.target.value })
                        }
                        className="mt-1.5 w-full border border-border px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        placeholder="+1 (555) 000-0000"
                        value={newClient.phone}
                        onChange={(e) =>
                          setNewClient({ ...newClient, phone: e.target.value })
                        }
                        className="mt-1.5 w-full border border-border px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                        Country
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. United States, India, UAE"
                        value={newClient.country}
                        onChange={(e) =>
                          setNewClient({ ...newClient, country: e.target.value })
                        }
                        className="mt-1.5 w-full border border-border px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                        Portal Username
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. ariya_client"
                        value={newClient.username}
                        onChange={(e) =>
                          setNewClient({ ...newClient, username: e.target.value })
                        }
                        className="mt-1.5 w-full border border-border bg-[#EEF2FF]/60 px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                        Portal Password
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          type={showClientPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={newClient.password}
                          onChange={(e) =>
                            setNewClient({ ...newClient, password: e.target.value })
                          }
                          className="w-full border border-border bg-[#EEF2FF]/60 py-2.5 pl-3.5 pr-10 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary focus:bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowClientPassword((c) => !c)}
                          aria-label={
                            showClientPassword ? 'Hide password' : 'Show password'
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted/70 hover:text-navy"
                        >
                          {showClientPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                      Initial Property Address
                    </label>
                    <input
                      type="text"
                      placeholder="12 Greenway Drive, Chennai"
                      value={newClient.propertyAddress}
                      onChange={(e) =>
                        setNewClient({ ...newClient, propertyAddress: e.target.value })
                      }
                      className="mt-1.5 w-full border border-border px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="button-premium mt-2 w-full justify-center border-primary bg-primary py-3 text-xs tracking-[0.16em] text-white hover:border-navy hover:bg-navy"
                  >
                    <UserPlus className="h-4 w-4" />
                    Create Client
                  </button>
                </form>
              </>
            ) : null}

            {modalMode === 'media' ? (
              <>
                <h3 className="font-display text-3xl font-semibold text-navy">
                  Upload Media
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Upload progress updates for {selectedClient?.name}.
                </p>

                <form onSubmit={handleUploadMedia} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                      Select Property
                    </label>
                    <select
                      value={mediaPropertyId}
                      onChange={(e) => setMediaPropertyId(e.target.value)}
                      className="mt-1.5 w-full border border-border bg-white px-3.5 py-2.5 text-sm text-navy outline-none focus:border-primary"
                    >
                      {selectedClient?.properties.map((prop) => (
                        <option key={prop.id} value={prop.id}>
                          {prop.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                      Media Type
                    </span>
                    <div className="mt-2 flex items-center gap-6">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-navy">
                        <input
                          type="radio"
                          name="media-type"
                          checked={mediaType === 'photo'}
                          onChange={() => setMediaType('photo')}
                          className="accent-primary"
                        />
                        <Camera className="h-3.5 w-3.5 text-navy/70" />
                        Photo
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-navy">
                        <input
                          type="radio"
                          name="media-type"
                          checked={mediaType === 'video'}
                          onChange={() => setMediaType('video')}
                          className="accent-primary"
                        />
                        <Video className="h-3.5 w-3.5 text-navy/70" />
                        Video
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                      {mediaType === 'video' ? 'Video File or URL' : 'Photo File or URL'}
                    </label>
                    <input
                      type="url"
                      placeholder={
                        mediaType === 'video'
                          ? 'Optional: Paste video URL (https://...)'
                          : 'Optional: Paste photo URL (https://...)'
                      }
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                      className="mt-1.5 w-full border border-border px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                      Or Upload File From Computer (Cloud Storage)
                    </label>
                    <input
                      type="file"
                      accept={mediaType === 'video' ? 'video/*' : 'image/*'}
                      onChange={handleFileChange}
                      className="mt-2 block w-full text-xs text-muted file:mr-3 file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-primary hover:file:bg-primary/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/80">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      placeholder="E.g., Front gate repaint — June 2026"
                      value={mediaDescription}
                      onChange={(e) => setMediaDescription(e.target.value)}
                      className="mt-1.5 w-full border border-border px-3.5 py-2.5 text-sm text-navy outline-none placeholder:text-muted/60 focus:border-primary"
                    />
                  </div>

                  {mediaError ? (
                    <p className="border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                      {mediaError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isUploadingMedia}
                    className="button-premium w-full justify-center border-primary bg-primary py-3 text-xs tracking-[0.16em] text-white hover:border-navy hover:bg-navy disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Plus className="h-4 w-4" />
                    {isUploadingMedia ? 'Uploading...' : 'Upload'}
                  </button>
                </form>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
