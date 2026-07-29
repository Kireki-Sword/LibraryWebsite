export function ResetPageContent() {
  return (
    <main className={"auth-reset-main"}>
      <section className={"auth-reset-card"} aria-labelledby={"reset-title"}>
        <p className={"auth-view-kicker"}>SECURE YOUR ACCOUNT</p>
        <h1 id={"reset-title"}>Choose a new password.</h1>
        <p className={"auth-reset-copy"}>Use at least eight characters. A longer, unique password is stronger.</p>
        <form className={"auth-form"} id={"reset-password-form"} noValidate>
          <div className={"auth-field"}>
            <label htmlFor={"reset-password"}>New password</label>
            <div className={"auth-input-shell"}>
              <i className={"ti ti-lock"} aria-hidden={"true"}></i>
              <input id={"reset-password"} name={"password"} type={"password"} autoComplete={"new-password"} minLength={8} aria-describedby={"reset-password-error"} required />
              <button className={"auth-password-toggle"} type={"button"} data-password-toggle={"reset-password"} aria-label={"Show password"} aria-controls={"reset-password"} aria-pressed={"false"}>
                <i className={"ti ti-eye"} aria-hidden={"true"}></i>
              </button>
            </div>
            <p className={"auth-field-message"} id={"reset-password-error"} aria-live={"polite"}></p>
          </div>
          <div className={"auth-field"}>
            <label htmlFor={"reset-password-confirm"}>Confirm new password</label>
            <div className={"auth-input-shell"}>
              <i className={"ti ti-lock-check"} aria-hidden={"true"}></i>
              <input id={"reset-password-confirm"} name={"passwordConfirm"} type={"password"} autoComplete={"new-password"} minLength={8} aria-describedby={"reset-password-confirm-error"} required />
              <button className={"auth-password-toggle"} type={"button"} data-password-toggle={"reset-password-confirm"} aria-label={"Show password"} aria-controls={"reset-password-confirm"} aria-pressed={"false"}>
                <i className={"ti ti-eye"} aria-hidden={"true"}></i>
              </button>
            </div>
            <p className={"auth-field-message"} id={"reset-password-confirm-error"} aria-live={"polite"}></p>
          </div>
          <button className={"auth-primary-action"} type={"submit"} disabled data-reset-submit={""}>
            <span data-submit-label={""}>Update password</span>
            <i className={"ti ti-arrow-right"} aria-hidden={"true"}></i>
          </button>
          <p className={"auth-form-status"} data-form-status={""} role={"status"} aria-live={"polite"}>Checking your recovery link…</p>
        </form>
      </section>
    </main>
  );
}
