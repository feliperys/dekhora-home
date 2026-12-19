"use client";

import React, { useState } from "react";
import { TranslationDictionary } from "@/data/translations";

interface ContactBookingProps {
  dict: TranslationDictionary;
  lang: string;
}

const AVAILABLE_TIMES = [
  "09:00",
  "10:00",
  "11:30",
  "14:00",
  "15:30",
  "17:00",
];

export default function ContactBooking({ dict, lang }: ContactBookingProps) {
  const t = dict.booking;
  const isEs = lang === "es";

  // Calendar state
  const [currentMonthOffset, setCurrentMonthOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [timeFormat, setTimeFormat] = useState<"12h" | "24h">("12h");

  // Form step
  const [isFormStep, setIsFormStep] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "kitchen",
    channel: "instagram",
  });

  // Calculate month view
  const today = new Date();
  const targetDate = new Date(today.getFullYear(), today.getMonth() + currentMonthOffset, 1);
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth();

  const monthNamesEs = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];
  const monthNamesEn = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const monthLabel = `${isEs ? monthNamesEs[month] : monthNamesEn[month]} ${year}`;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayWeekIndex = new Date(year, month, 1).getDay(); // 0 is Sunday

  // Days array (adjusted for Monday start like Monolog/Europe/Colombia)
  // 0: Mon, 1: Tue, ... 6: Sun
  const startDay = (firstDayWeekIndex + 6) % 7;
  const days: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }

  const isDayAvailable = (d: number) => {
    const dateObj = new Date(year, month, d);
    const dayOfWeek = dateObj.getDay();
    // Weekdays only (Mon to Fri) and not past dates
    const isPast = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    return !isPast && !isWeekend;
  };

  const handleSelectDay = (d: number) => {
    if (!isDayAvailable(d)) return;
    const formatted = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    setSelectedDate(formatted);
    setSelectedTime(null);
  };

  const handleSelectTime = (time: string) => {
    setSelectedTime(time);
    setIsFormStep(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setIsSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(dict.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setIsFormStep(false);
    setSelectedDate(null);
    setSelectedTime(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "kitchen",
      channel: "instagram",
    });
  };

  return (
    <div className="booking-system">
      {/* Hero Header matching bymonolog */}
      <header className="booking-hero">
        <h1 className="booking-title">
          {t.heroTitle.split("\n").map((line, idx) => (
            <React.Fragment key={idx}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </h1>
        <p className="booking-subtitle">{t.heroSubtitle}</p>
      </header>

      {/* Main Booking Card (inspired by Cal.com in Monolog) */}
      <div className="booking-card">
        {/* Left Column: Host / Meeting Details */}
        <div className="booking-sidebar">
          <div className="booking-avatar-wrap">
            <div className="booking-avatar">
              <img
                src="/logos/Dekhora_ISO_White.svg"
                alt="Dekhora Home"
                className="booking-avatar-iso"
              />
            </div>
            <div>
              <p className="booking-host-name">Dekhora @STUDIO</p>
              <p className="booking-host-team">{t.badge}</p>
            </div>
          </div>

          <h2 className="booking-event-title">
            {isEs ? "Llamada de diagnóstico · Dekhora" : "Discovery call · Dekhora"}
          </h2>

          <div className="booking-partners-quote">
            <p className="booking-quote-label">
              {isEs ? "Nuestro enfoque:" : "Our approach:"}
            </p>
            <p className="booking-quote-text">
              &ldquo;
              {isEs
                ? "Cada proyecto parte de entender cómo vives el espacio, seleccionando maderas, piedras y luz pensadas para durar."
                : "Every project begins by understanding how you live in the space, selecting timber, stone, and lighting built to endure."}
              &rdquo;
            </p>
            <span className="booking-quote-author">— Dekhora Home Studio</span>
          </div>

          <div className="booking-meta">
            <div className="booking-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="booking-icon">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{t.duration}</span>
            </div>

            <div className="booking-meta-item">
              <svg viewBox="0 0 24 24" fill="currentColor" className="booking-icon google-meet-icon">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
              </svg>
              <span>{t.platform}</span>
            </div>

            <div className="booking-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="booking-icon">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>{t.timezone}</span>
            </div>
          </div>

          {selectedDate && selectedTime && (
            <div className="booking-selected-slot">
              <p className="booking-slot-label">{isEs ? "Horario seleccionado:" : "Selected slot:"}</p>
              <p className="booking-slot-val">
                {selectedDate} · {selectedTime}
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Calendar or Form */}
        <div className="booking-content">
          {!isSubmitted ? (
            !isFormStep ? (
              <div className="booking-calendar-view">
                <div className="calendar-panel">
                  {/* Calendar Nav */}
                  <div className="calendar-header">
                    <h3 className="calendar-month-name">{monthLabel}</h3>
                    <div className="calendar-nav-buttons">
                      <button
                        type="button"
                        aria-label={isEs ? "Mes anterior" : "Previous month"}
                        disabled={currentMonthOffset <= 0}
                        onClick={() => setCurrentMonthOffset((p) => p - 1)}
                        className="calendar-nav-btn"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        aria-label={isEs ? "Mes siguiente" : "Next month"}
                        disabled={currentMonthOffset >= 3}
                        onClick={() => setCurrentMonthOffset((p) => p + 1)}
                        className="calendar-nav-btn"
                      >
                        ›
                      </button>
                    </div>
                  </div>

                  {/* Weekday headers */}
                  <div className="calendar-weekdays">
                    {isEs
                      ? ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"].map((w) => (
                          <span key={w}>{w}</span>
                        ))
                      : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((w) => (
                          <span key={w}>{w}</span>
                        ))}
                  </div>

                  {/* Days grid */}
                  <div className="calendar-days-grid">
                    {days.map((day, idx) => {
                      if (day === null) {
                        return <div key={`empty-${idx}`} className="calendar-day empty" />;
                      }
                      const available = isDayAvailable(day);
                      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                      const isSelected = selectedDate === dateStr;
                      const isToday =
                        year === today.getFullYear() &&
                        month === today.getMonth() &&
                        day === today.getDate();

                      return (
                        <button
                          key={`day-${day}`}
                          type="button"
                          disabled={!available}
                          onClick={() => handleSelectDay(day)}
                          className={`calendar-day${available ? " available" : ""}${isSelected ? " selected" : ""}${isToday ? " is-today" : ""}`}
                        >
                          <span>{day}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slots panel */}
                <div className="slots-panel">
                  <div className="slots-header-row">
                    <h4 className="slots-heading">
                      {selectedDate
                        ? (() => {
                            const [y, m, d] = selectedDate.split("-").map(Number);
                            const dt = new Date(y, m - 1, d);
                            const dayNames = isEs
                              ? ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"]
                              : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
                            return `${dayNames[dt.getDay()]} ${d}`;
                          })()
                        : t.selectDate}
                    </h4>

                    <div className="time-format-toggle" role="group" aria-label="Format">
                      <button
                        type="button"
                        className={`format-btn${timeFormat === "12h" ? " active" : ""}`}
                        onClick={() => setTimeFormat("12h")}
                      >
                        12h
                      </button>
                      <button
                        type="button"
                        className={`format-btn${timeFormat === "24h" ? " active" : ""}`}
                        onClick={() => setTimeFormat("24h")}
                      >
                        24h
                      </button>
                    </div>
                  </div>

                  {selectedDate ? (
                    <div className="slots-list">
                      {AVAILABLE_TIMES.map((time) => {
                        const [hh, mm] = time.split(":").map(Number);
                        const displayTime =
                          timeFormat === "12h"
                            ? `${hh > 12 ? hh - 12 : hh}:${String(mm).padStart(2, "0")}${hh >= 12 ? "pm" : "am"}`
                            : time;

                        return (
                          <button
                            key={time}
                            type="button"
                            onClick={() => handleSelectTime(displayTime)}
                            className={`slot-btn${selectedTime === displayTime ? " active" : ""}`}
                          >
                            <span>{displayTime}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="slots-empty-state">
                      <p>{isEs ? "Elige un día en el calendario para ver los horarios disponibles." : "Pick a date on the calendar to see available slots."}</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Minimal Question Form */
              <div className="booking-form-view">
                <div className="booking-form-header">
                  <button
                    type="button"
                    onClick={() => setIsFormStep(false)}
                    className="booking-back-btn"
                  >
                    ← {t.backToCalendar}
                  </button>
                  <h3 className="booking-form-title">{t.confirmStep}</h3>
                </div>

                <form onSubmit={handleSubmit} className="booking-form">
                  {/* Name */}
                  <div className="form-field">
                    <label htmlFor="field-name">{t.nameLabel}</label>
                    <input
                      id="field-name"
                      type="text"
                      required
                      placeholder={t.namePlaceholder}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>

                  {/* Email */}
                  <div className="form-field">
                    <label htmlFor="field-email">{t.emailLabel}</label>
                    <input
                      id="field-email"
                      type="email"
                      required
                      placeholder={t.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>

                  {/* Phone */}
                  <div className="form-field">
                    <label htmlFor="field-phone">{t.phoneLabel}</label>
                    <input
                      id="field-phone"
                      type="tel"
                      required
                      placeholder={t.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>

                  {/* Project Type */}
                  <div className="form-field">
                    <label htmlFor="field-type">{t.projectTypeLabel}</label>
                    <select
                      id="field-type"
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({ ...formData, projectType: e.target.value })
                      }
                    >
                      <option value="kitchen">
                        {t.projectTypeOptions.kitchen}
                      </option>
                      <option value="bathroom">
                        {t.projectTypeOptions.bathroom}
                      </option>
                      <option value="living">
                        {t.projectTypeOptions.living}
                      </option>
                      <option value="fullResidence">
                        {t.projectTypeOptions.fullResidence}
                      </option>
                      <option value="commercial">
                        {t.projectTypeOptions.commercial}
                      </option>
                      <option value="other">
                        {t.projectTypeOptions.other}
                      </option>
                    </select>
                  </div>

                  {/* Referral Channel */}
                  <div className="form-field">
                    <label htmlFor="field-channel">{t.channelLabel}</label>
                    <select
                      id="field-channel"
                      value={formData.channel}
                      onChange={(e) =>
                        setFormData({ ...formData, channel: e.target.value })
                      }
                    >
                      <option value="instagram">
                        {t.channelOptions.instagram}
                      </option>
                      <option value="recommendation">
                        {t.channelOptions.recommendation}
                      </option>
                      <option value="google">
                        {t.channelOptions.google}
                      </option>
                      <option value="portfolio">
                        {t.channelOptions.portfolio}
                      </option>
                      <option value="other">
                        {t.channelOptions.other}
                      </option>
                    </select>
                  </div>

                  <button type="submit" className="booking-submit-btn">
                    <span>{t.submitButton}</span>
                    <span className="submit-arrow" aria-hidden="true">→</span>
                  </button>
                </form>
              </div>
            )
          ) : (
            /* Success confirmation screen with direct WhatsApp & Email handoff */
            <div className="booking-success-view">
              <div className="success-icon">✓</div>
              <h3 className="success-title">{t.successTitle}</h3>
              <p className="success-slot">
                {selectedDate} · {selectedTime}
              </p>
              <p className="success-text">{t.successMessage}</p>
              <div className="booking-success-actions">
                <a
                  href={`https://wa.me/573103287250?text=${encodeURIComponent(
                    isEs
                      ? `Hola Dekhora Home, soy ${formData.name}. Agendé una llamada de diagnóstico para el ${selectedDate} a las ${selectedTime} (${t.projectTypeOptions[formData.projectType as keyof typeof t.projectTypeOptions] ?? formData.projectType}). Mi correo es ${formData.email} y teléfono ${formData.phone}.`
                      : `Hello Dekhora Home, I'm ${formData.name}. I booked a discovery call for ${selectedDate} at ${selectedTime} (${t.projectTypeOptions[formData.projectType as keyof typeof t.projectTypeOptions] ?? formData.projectType}). Email: ${formData.email}, Phone: ${formData.phone}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-submit-btn booking-whatsapp-btn"
                >
                  <span>
                    {isEs ? "Confirmar por WhatsApp" : "Confirm via WhatsApp"}
                  </span>
                  <span className="submit-arrow" aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="booking-reset-btn"
                >
                  {t.resetButton}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Copy Email section matching bymonolog */}
      <div className="copy-email-bar">
        <p className="copy-email-caption">{t.preferEmail}</p>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="copy-email-button"
          aria-label={t.copyEmail}
        >
          <span className="copy-email-text">{dict.contact.email}</span>
          <span className="copy-email-pill">
            {copiedEmail ? t.copied : t.copyEmail}
          </span>
        </button>
      </div>
    </div>
  );
}

