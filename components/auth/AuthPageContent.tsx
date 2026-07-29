export function AuthPageContent() {
  return (
    <main className={"auth-main"} id={"auth-main"}>
      <section className={"auth-shell"} data-auth-shell={""} aria-label={"Inkwell account access"}>
        <div className={"auth-aurora auth-aurora-one"} aria-hidden={"true"}></div>
        <div className={"auth-aurora auth-aurora-two"} aria-hidden={"true"}></div>
        <div className={"auth-mobile-tabs"} role={"tablist"} aria-label={"Choose account action"}>
          <button id={"login-tab"} className={"auth-mobile-tab is-active"} type={"button"} role={"tab"} aria-selected={"true"} aria-controls={"login-view"} data-auth-switch={"login"}>
            
          Log in
        
          </button>
          <button id={"signup-tab"} className={"auth-mobile-tab"} type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"signup-view"} data-auth-switch={"signup"}>
            
          Sign up
        
          </button>
        </div>
        <div className={"auth-form-stage"} data-auth-form-stage={""}>
          <article className={"auth-view auth-view-login is-active"} id={"login-view"} data-auth-view={"login"} role={"tabpanel"} aria-labelledby={"login-tab"}>
            <div className={"auth-form-card"}>
              <div className={"auth-mode-switch"} role={"group"} aria-label={"Choose account action"}>
                <button className={"auth-mode-option is-active"} type={"button"} data-auth-switch={"login"} aria-pressed={"true"}>Log in</button>
                <button className={"auth-mode-option"} type={"button"} data-auth-switch={"signup"} aria-pressed={"false"}>Sign up</button>
              </div>
              <header className={"auth-view-header"}>
                <p className={"auth-view-kicker"}>WELCOME BACK</p>
                <h1>Return to your shelf.</h1>
                <p>Open your library, saved moments, and reflections exactly where you left them.</p>
              </header>
              <button className={"auth-provider-button"} type={"button"} data-oauth-provider={"google"}>
                <i className={"ti ti-brand-google"} aria-hidden={"true"}></i>
                <span>Continue with Google</span>
              </button>
              <div className={"auth-divider"} aria-hidden={"true"}>
                <span>or use email</span>
              </div>
              <form className={"auth-form"} id={"login-form"} data-auth-form={"login"} noValidate>
                <div className={"auth-field"}>
                  <label htmlFor={"login-email"}>Email address</label>
                  <div className={"auth-input-shell"}>
                    <i className={"ti ti-mail"} aria-hidden={"true"}></i>
                    <input id={"login-email"} name={"email"} type={"email"} inputMode={"email"} autoComplete={"email"} placeholder={"reader@example.com"} aria-describedby={"login-email-error"} required />
                  </div>
                  <p className={"auth-field-message"} id={"login-email-error"} aria-live={"polite"}></p>
                </div>
                <div className={"auth-field"}>
                  <div className={"auth-label-row"}>
                    <label htmlFor={"login-password"}>Password</label>
                    <button className={"auth-inline-button"} type={"button"} data-auth-switch={"forgot"}>
                      
                    Forgot password?
                  
                    </button>
                  </div>
                  <div className={"auth-input-shell"}>
                    <i className={"ti ti-lock"} aria-hidden={"true"}></i>
                    <input id={"login-password"} name={"password"} type={"password"} autoComplete={"current-password"} placeholder={"Enter your password"} aria-describedby={"login-password-error"} required />
                    <button className={"auth-password-toggle"} type={"button"} data-password-toggle={"login-password"} aria-label={"Show password"} aria-controls={"login-password"} aria-pressed={"false"}>
                      <i className={"ti ti-eye"} aria-hidden={"true"}></i>
                    </button>
                  </div>
                  <p className={"auth-field-message"} id={"login-password-error"} aria-live={"polite"}></p>
                </div>
                <button className={"auth-primary-action"} type={"submit"}>
                  <span data-submit-label={""}>Continue to Inkwell</span>
                  <i className={"ti ti-arrow-right"} aria-hidden={"true"}></i>
                </button>
                <p className={"auth-form-status"} data-form-status={""} role={"status"} aria-live={"polite"}></p>
              </form>
              <p className={"auth-mobile-switch-copy"}>
                
              New to Inkwell?
              
                <button type={"button"} data-auth-switch={"signup"}>Create your account</button>
              </p>
            </div>
          </article>
          <article className={"auth-view auth-view-signup"} id={"signup-view"} data-auth-view={"signup"} role={"tabpanel"} aria-labelledby={"signup-tab"} aria-hidden={"true"} inert hidden>
            <div className={"auth-form-card"}>
              <div className={"auth-mode-switch"} role={"group"} aria-label={"Choose account action"}>
                <button className={"auth-mode-option"} type={"button"} data-auth-switch={"login"} aria-pressed={"false"}>Log in</button>
                <button className={"auth-mode-option is-active"} type={"button"} data-auth-switch={"signup"} aria-pressed={"true"}>Sign up</button>
              </div>
              <header className={"auth-view-header"}>
                <p className={"auth-view-kicker"}>BEGIN YOUR COLLECTION</p>
                <h1>Make space for what stays.</h1>
                <p>Create your account now. You can choose a display name and profile details later.</p>
              </header>
              <button className={"auth-provider-button"} type={"button"} data-oauth-provider={"google"}>
                <i className={"ti ti-brand-google"} aria-hidden={"true"}></i>
                <span>Sign up with Google</span>
              </button>
              <div className={"auth-divider"} aria-hidden={"true"}>
                <span>or use email</span>
              </div>
              <form className={"auth-form"} id={"signup-form"} data-auth-form={"signup"} noValidate>
                <div className={"auth-field"}>
                  <label htmlFor={"signup-email"}>Email address</label>
                  <div className={"auth-input-shell"}>
                    <i className={"ti ti-mail"} aria-hidden={"true"}></i>
                    <input id={"signup-email"} name={"email"} type={"email"} inputMode={"email"} autoComplete={"email"} placeholder={"reader@example.com"} aria-describedby={"signup-email-error"} required />
                  </div>
                  <p className={"auth-field-message"} id={"signup-email-error"} aria-live={"polite"}></p>
                </div>
                <div className={"auth-field"}>
                  <label htmlFor={"signup-password"}>Password</label>
                  <div className={"auth-input-shell"}>
                    <i className={"ti ti-lock"} aria-hidden={"true"}></i>
                    <input id={"signup-password"} name={"password"} type={"password"} autoComplete={"new-password"} minLength={8} placeholder={"Use at least 8 characters"} aria-describedby={"signup-password-help signup-password-error"} required />
                    <button className={"auth-password-toggle"} type={"button"} data-password-toggle={"signup-password"} aria-label={"Show password"} aria-controls={"signup-password"} aria-pressed={"false"}>
                      <i className={"ti ti-eye"} aria-hidden={"true"}></i>
                    </button>
                  </div>
                  <div className={"auth-password-feedback"} id={"signup-password-help"} data-password-feedback={""} data-score={"0"}>
                    <div className={"auth-strength-track"} aria-hidden={"true"}>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <p data-strength-label={""}>Use 8 or more characters. Longer is stronger.</p>
                  </div>
                  <p className={"auth-field-message"} id={"signup-password-error"} aria-live={"polite"}></p>
                </div>
                <label className={"auth-checkbox auth-terms"}>
                  <input id={"signup-terms"} name={"terms"} type={"checkbox"} aria-describedby={"signup-terms-error"} required />
                  <span className={"auth-checkbox-box"} aria-hidden={"true"}>
                    <i className={"ti ti-check"}></i>
                  </span>
                  <span>I agree to the Terms and Privacy Policy.</span>
                </label>
                <p className={"auth-field-message auth-terms-error"} id={"signup-terms-error"} aria-live={"polite"}></p>
                <button className={"auth-primary-action"} type={"submit"}>
                  <span data-submit-label={""}>Create my library</span>
                  <i className={"ti ti-arrow-right"} aria-hidden={"true"}></i>
                </button>
                <p className={"auth-form-status"} data-form-status={""} role={"status"} aria-live={"polite"}></p>
              </form>
              <p className={"auth-mobile-switch-copy"}>
                
              Already have an account?
              
                <button type={"button"} data-auth-switch={"login"}>Return to login</button>
              </p>
            </div>
          </article>
          <article className={"auth-view auth-view-forgot"} id={"forgot-view"} data-auth-view={"forgot"} aria-hidden={"true"} inert hidden>
            <div className={"auth-form-card auth-form-card-compact"}>
              <button className={"auth-text-back"} type={"button"} data-auth-switch={"login"}>
                <i className={"ti ti-arrow-left"} aria-hidden={"true"}></i>
                
              Back to login
            
              </button>
              <header className={"auth-view-header"}>
                <p className={"auth-view-kicker"}>PASSWORD RECOVERY</p>
                <h1>Find your way back.</h1>
                <p>Enter your account email and we will send you a secure password-reset link.</p>
              </header>
              <form className={"auth-form"} id={"forgot-form"} data-auth-form={"forgot"} noValidate>
                <div className={"auth-field"}>
                  <label htmlFor={"forgot-email"}>Email address</label>
                  <div className={"auth-input-shell"}>
                    <i className={"ti ti-mail"} aria-hidden={"true"}></i>
                    <input id={"forgot-email"} name={"email"} type={"email"} inputMode={"email"} autoComplete={"email"} placeholder={"reader@example.com"} aria-describedby={"forgot-email-error"} required />
                  </div>
                  <p className={"auth-field-message"} id={"forgot-email-error"} aria-live={"polite"}></p>
                </div>
                <button className={"auth-primary-action"} type={"submit"}>
                  <span data-submit-label={""}>Send reset link</span>
                  <i className={"ti ti-send"} aria-hidden={"true"}></i>
                </button>
                <p className={"auth-form-status"} data-form-status={""} role={"status"} aria-live={"polite"}></p>
              </form>
            </div>
          </article>
        </div>
        <aside className={"auth-story-panel"} data-story-panel={""} aria-live={"polite"}>
          <div className={"auth-story-copy is-active"} data-story-copy={"login"}>
            <p className={"auth-story-eyebrow"}>
              <span>01</span>
               CONTINUE YOUR STORY
            </p>
            <h2>Your shelf is waiting.</h2>
            <p>Return to the stories, quotes, moments, and reflections you saved.</p>
            <div className={"auth-story-switch"}>
              <span>New to Inkwell?</span>
              <button className={"auth-story-switch-button"} type={"button"} data-auth-switch={"signup"}>
                <span>Create an account</span>
                <i className={"ti ti-arrow-right"} aria-hidden={"true"}></i>
              </button>
            </div>
          </div>
          <div className={"auth-story-copy"} data-story-copy={"signup"} aria-hidden={"true"}>
            <p className={"auth-story-eyebrow"}>
              <span>02</span>
               BEGIN YOUR COLLECTION
            </p>
            <h2>Make room for what stays.</h2>
            <p>Build a private library for stories, quotes, moments, notes, and thoughts.</p>
            <div className={"auth-story-switch"}>
              <span>Already have an account?</span>
              <button className={"auth-story-switch-button"} type={"button"} data-auth-switch={"login"}>
                <i className={"ti ti-arrow-left"} aria-hidden={"true"}></i>
                <span>Return to login</span>
              </button>
            </div>
          </div>
          <div className={"auth-story-copy"} data-story-copy={"forgot"} aria-hidden={"true"}>
            <p className={"auth-story-eyebrow"}>
              <span>01</span>
               RETURN TO INKWELL
            </p>
            <h2>Your library is still here.</h2>
            <p>Use the recovery email to choose a new password and continue where you left off.</p>
            <div className={"auth-story-switch"}>
              <span>Remembered your password?</span>
              <button className={"auth-story-switch-button"} type={"button"} data-auth-switch={"login"}>
                <i className={"ti ti-arrow-left"} aria-hidden={"true"}></i>
                <span>Return to login</span>
              </button>
            </div>
          </div>
          <div className={"auth-memory-art"} aria-hidden={"true"}>
            <span className={"auth-orbit auth-orbit-one"}></span>
            <span className={"auth-orbit auth-orbit-two"}></span>
            <article className={"auth-memory-card auth-memory-quote"}>
              <small>QUOTE · 04</small>
              <p>“A reflection remembers the person you were when the story found you.”</p>
            </article>
            <article className={"auth-memory-card auth-memory-cover"}>
              <div className={"auth-cover-art"}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <small>SAVED STORY</small>
              <strong>The Quiet Between Chapters</strong>
            </article>
            <article className={"auth-memory-card auth-memory-thought"}>
              <small>THOUGHT · 11:42 PM</small>
              <p>Progress is not always moving forward. Sometimes it is finally seeing what was already there.</p>
            </article>
          </div>
        </aside>
      </section>
    </main>
  );
}
