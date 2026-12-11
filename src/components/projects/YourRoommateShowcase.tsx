import { useMemo, useState } from 'react';
import { Check, MapPin, MessageSquare, Sparkles, UserPlus, Clock } from 'lucide-react';
import {
  ROOMMATE_FILTER_TAGS,
  SAMPLE_ROOMMATES,
  type RoommateFilterTag,
} from '../../config/projectsConfig';

interface YourRoommateShowcaseProps {
  isDark: boolean;
}

const INTRO_NOTES = [
  'Hi! Looking for a tidy 2BHK share near campus.',
  'Hey! Our schedules look super compatible — open to chat?',
] as const;

export function YourRoommateShowcase({ isDark }: YourRoommateShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<RoommateFilterTag>('All');
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_ROOMMATES[0].id);
  const [connectedIds, setConnectedIds] = useState<Record<string, boolean>>({});
  const [noteIndex, setNoteIndex] = useState<number>(0);
  const [liveStatus, setLiveStatus] = useState<string>(
    'Showing all 4 sample roommate profiles.'
  );

  const filteredProfiles = useMemo(() => {
    if (activeFilter === 'All') return SAMPLE_ROOMMATES;
    return SAMPLE_ROOMMATES.filter((profile) => profile.tags.includes(activeFilter));
  }, [activeFilter]);

  const activeProfile = useMemo(() => {
    return (
      filteredProfiles.find((p) => p.id === selectedId) ??
      filteredProfiles[0] ??
      SAMPLE_ROOMMATES[0]
    );
  }, [filteredProfiles, selectedId]);

  const handleSelectFilter = (tag: RoommateFilterTag) => {
    setActiveFilter(tag);
    const nextMatches =
      tag === 'All'
        ? SAMPLE_ROOMMATES
        : SAMPLE_ROOMMATES.filter((p) => p.tags.includes(tag));

    if (nextMatches.length > 0 && !nextMatches.some((p) => p.id === selectedId)) {
      setSelectedId(nextMatches[0].id);
    }
    setLiveStatus(
      `Filtered sample profiles by ${tag}. ${nextMatches.length} sample ${
        nextMatches.length === 1 ? 'profile' : 'profiles'
      } shown.`
    );
  };

  const handleSelectProfile = (id: string, name: string) => {
    setSelectedId(id);
    setLiveStatus(`Viewing sample profile details for ${name}.`);
  };

  const handleToggleConnect = (id: string, name: string) => {
    setConnectedIds((prev) => {
      const nextValue = !prev[id];
      setLiveStatus(
        nextValue
          ? `Demo connection request sent to ${name} (local preview state only).`
          : `Cancelled demo connection request for ${name}.`
      );
      return { ...prev, [id]: nextValue };
    });
  };

  const isConnected = Boolean(connectedIds[activeProfile.id]);

  return (
    <div
      className="roommate-showcase"
      data-dark={isDark ? 'true' : 'false'}
    >
      {/* Animated contact shadows anchored on the walnut pedestal */}
      <div className="rm-shadow-laptop" aria-hidden="true" />
      <div className="rm-shadow-phone" aria-hidden="true" />

      <div className="rm-devices-cluster">
        {/* Device 01: Realistic Studio Laptop Product Showcase */}
        <div className="rm-laptop" aria-label="Laptop preview of yourRoommate web discovery interface">
          <div className="rm-laptop-lid">
            <div className="rm-laptop-camera-dot" aria-hidden="true" />
            <div className="rm-laptop-screen">
              {/* App Top Bar */}
              <div className="rm-app-topbar">
                <div className="rm-brand">
                  <span className="rm-brand-dot" aria-hidden="true" />
                  <span className="rm-brand-word">
                    your<strong>Roommate</strong>
                  </span>
                </div>
                <span className="rm-sample-pill">Sample Data</span>
              </div>

              {/* Working Lifestyle / Preference Filter Bar */}
              <div
                className="rm-filter-bar"
                role="group"
                aria-label="Filter sample roommate profiles"
              >
                {ROOMMATE_FILTER_TAGS.map((tag) => {
                  const selected = activeFilter === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      className="rm-filter-chip"
                      aria-pressed={selected}
                      onClick={() => handleSelectFilter(tag)}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              {/* Sample Roommate Profile Cards Grid */}
              <div className="rm-profile-grid" aria-label="Sample roommate profiles">
                {filteredProfiles.map((profile) => {
                  const isCurrent = profile.id === activeProfile.id;
                  const sent = Boolean(connectedIds[profile.id]);
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      className="rm-profile-item"
                      data-selected={isCurrent ? 'true' : 'false'}
                      aria-pressed={isCurrent}
                      onClick={() => handleSelectProfile(profile.id, profile.name)}
                    >
                      <div className="rm-profile-head">
                        <span
                          className="rm-avatar"
                          style={{ backgroundColor: profile.avatarTone }}
                          aria-hidden="true"
                        >
                          {profile.initials}
                        </span>
                        <div className="rm-profile-meta">
                          <span className="rm-profile-name">{profile.name}</span>
                          <span className="rm-profile-role">{profile.role}</span>
                        </div>
                        {sent && (
                          <span className="rm-mini-sent" aria-label="Connected">
                            ✓
                          </span>
                        )}
                      </div>

                      <div className="rm-profile-sub">
                        <span className="rm-budget">{profile.budget}</span>
                        <span className="rm-sample-tag">Sample</span>
                      </div>

                      <div className="rm-tags-row" aria-hidden="true">
                        {profile.tags.slice(0, 2).map((t) => (
                          <span key={t} className="rm-micro-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Anodized Laptop Aluminum Hinge & Keyboard Base Lip */}
          <div className="rm-laptop-base" aria-hidden="true">
            <div className="rm-laptop-notch" />
          </div>
        </div>

        {/* Device 02: Realistic Smartphone Product Showcase (Synced Detail + Connect Interface) */}
        <div
          className="rm-phone"
          aria-label="Smartphone preview displaying selected sample profile details and connection flow"
        >
          <div className="rm-phone-chassis">
            <div className="rm-phone-notch" aria-hidden="true" />
            <div className="rm-phone-screen">
              <div className="rm-phone-header">
                <span className="rm-phone-kicker">Profile Preview</span>
                <span className="rm-sample-pill rm-sample-pill-sm">Sample Profile</span>
              </div>

              <div className="rm-detail-hero">
                <span
                  className="rm-avatar rm-avatar-lg"
                  style={{ backgroundColor: activeProfile.avatarTone }}
                  aria-hidden="true"
                >
                  {activeProfile.initials}
                </span>
                <div className="rm-detail-identity">
                  <strong className="rm-detail-name">{activeProfile.name}</strong>
                  <span className="rm-detail-role">{activeProfile.role}</span>
                </div>
              </div>

              <div className="rm-detail-facts">
                <div className="rm-fact-line">
                  <MapPin size={11} aria-hidden="true" />
                  <span>{activeProfile.locality}</span>
                </div>
                <div className="rm-fact-line">
                  <Clock size={11} aria-hidden="true" />
                  <span>{activeProfile.schedule}</span>
                </div>
              </div>

              <p className="rm-detail-bio">{activeProfile.bio}</p>

              <div className="rm-pref-pills" aria-label="Living preferences">
                {activeProfile.preferences.map((pref) => (
                  <span key={pref} className="rm-pref-pill">
                    {pref}
                  </span>
                ))}
              </div>

              {/* Interactive Connection Request Box */}
              <div className="rm-connect-box">
                <button
                  type="button"
                  className="rm-note-toggle"
                  onClick={() => setNoteIndex((n) => (n + 1) % INTRO_NOTES.length)}
                  aria-label="Cycle sample intro message"
                >
                  <MessageSquare size={10} aria-hidden="true" />
                  <span>&ldquo;{INTRO_NOTES[noteIndex]}&rdquo;</span>
                </button>

                <button
                  type="button"
                  className="rm-connect-btn"
                  data-connected={isConnected ? 'true' : 'false'}
                  onClick={() => handleToggleConnect(activeProfile.id, activeProfile.name)}
                >
                  {isConnected ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>Request Sent (Demo)</span>
                    </>
                  ) : (
                    <>
                      <UserPlus size={13} aria-hidden="true" />
                      <span>Connect</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="rm-phone-homebar" aria-hidden="true" />
          </div>
        </div>
      </div>

      <p className="showcase-disclaimer">
        <Sparkles size={12} aria-hidden="true" />
        <span>
          Sample data prototype · Not connected to a live Firebase backend in this offline demo.
        </span>
      </p>

      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>
    </div>
  );
}
