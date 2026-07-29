export function DetailPageContent() {
  return (
    <main className={"detail-page"}>
      <div className={"detail-page-glow detail-page-glow-left"} aria-hidden={"true"}></div>
      <div className={"detail-page-glow detail-page-glow-right"} aria-hidden={"true"}></div>
      <div className={"detail-container"}>
        <div className={"detail-page-tools"}>
          <button id={"detail-back-button"} className={"detail-back-link"} type={"button"}>
            <i className={"ti ti-arrow-left"} aria-hidden={"true"}></i>
            

          Back to results
        
          </button>
        </div>
        <section id={"detail-loading"} className={"detail-state-card"} aria-live={"polite"}>
          <div className={"detail-loading-mark"} aria-hidden={"true"}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span className={"detail-eyebrow"}>
            
          Inkwell catalogue
        
          </span>
          <h1>
            
          Opening this story
        
          </h1>
          <p>
            
          Gathering every available manga publication
          and anime adaptation.
        
          </p>
        </section>
        <section id={"detail-error"} className={"detail-state-card"} role={"alert"} hidden>
          <span className={"detail-state-icon"} aria-hidden={"true"}>
            <i className={"ti ti-book-off"}></i>
          </span>
          <span className={"detail-eyebrow"}>
            
          Catalogue error
        
          </span>
          <h1>
            
          This title could not be opened
        
          </h1>
          <p id={"detail-error-message"}>
            
          The requested catalogue entry could not be found.
        
          </p>
          <div className={"detail-state-actions"}>
            <button id={"detail-retry-button"} className={"detail-button detail-button-primary"} type={"button"}>
              <i className={"ti ti-refresh"} aria-hidden={"true"}></i>
              

            Try again
          
            </button>
            <a href={"search.html"} className={"detail-button detail-button-secondary"}>
              
            Back to search
          
            </a>
          </div>
        </section>
        <div id={"detail-content"} className={"detail-content"} hidden>
          <article className={"detail-hero"} aria-labelledby={"detail-title"}>
            <div id={"detail-ambient-cover"} className={"detail-ambient-cover"} aria-hidden={"true"}></div>
            <div className={"detail-cover-column"}>
              <figure className={"detail-cover-frame"}>
                <img id={"detail-cover"} src={""} alt={""} width={"720"} height={"1080"} decoding={"async"} fetchPriority={"high"} />
                <span className={"detail-cover-fallback"} aria-hidden={"true"}>
                  <i className={"ti ti-book-2"}></i>
                </span>
              </figure>
            </div>
            <div className={"detail-identity"}>
              <div id={"detail-types"} className={"detail-format-list"} aria-label={"Available formats"}></div>
              <h1 id={"detail-title"}>
                
              Title
            
              </h1>
              <p id={"detail-alternative-titles"} className={"detail-alternative-titles"} hidden></p>
              <p id={"detail-creator-row"} className={"detail-creator-row"}>
                <span>
                  
                Created by
              
                </span>
                <strong id={"detail-creator"}>
                  
                Unknown creator
              
                </strong>
              </p>
              <div id={"detail-genres"} className={"detail-chip-list detail-genre-list"} aria-label={"Genres"}></div>
            </div>
            <aside className={"detail-action-panel"} aria-label={"Title actions"}>
              <section id={"detail-score-card"} className={"detail-score-card"} aria-label={"Inkwell editorial score"} hidden>
                <div>
                  <span className={"detail-score-label"}>
                    
                  Inkwell score
                
                  </span>
                  <p className={"detail-score-value"}>
                    <i className={"ti ti-star-filled"} aria-hidden={"true"}></i>
                    <strong id={"detail-score"}>
                      
                    0
                  
                    </strong>
                    <small>
                      
                    /10
                  
                    </small>
                  </p>
                </div>
                <p id={"detail-score-caption"} className={"detail-score-caption"}>
                  
                Editorial rating
              
                </p>
              </section>
              <section className={"detail-library-block"} aria-labelledby={"detail-library-title"}>
                <div className={"detail-library-heading"}>
                  <span className={"detail-library-icon"} aria-hidden={"true"}>
                    <i className={"ti ti-books"}></i>
                  </span>
                  <div>
                    <span className={"detail-eyebrow"}>
                      
                    Your library
                  
                    </span>
                    <h2 id={"detail-library-title"}>
                      
                    My status
                  
                    </h2>
                  </div>
                </div>
                <div id={"detail-library-summary"} className={"detail-library-summary"} hidden></div>
                <div className={"detail-library-picker"} data-detail-library-picker={""}>
                  <button id={"detail-library-trigger"} className={"detail-library-trigger"} type={"button"} aria-haspopup={"menu"} aria-expanded={"false"} aria-controls={"detail-library-menu"}>
                    <i id={"detail-library-trigger-icon"} className={"ti ti-plus"} aria-hidden={"true"}></i>
                    <span id={"detail-library-trigger-label"}>
                      
                    Add to library
                  
                    </span>
                    <i className={"ti ti-chevron-down detail-library-chevron"} aria-hidden={"true"}></i>
                  </button>
                  <div id={"detail-library-menu"} className={"detail-library-menu"} role={"menu"} aria-label={"Choose a format and status"} hidden>
                    <header className={"detail-library-menu-header"}>
                      <button id={"detail-library-menu-back"} className={"detail-library-menu-back"} type={"button"} aria-label={"Back to formats"} hidden>
                        <i className={"ti ti-arrow-left"} aria-hidden={"true"}></i>
                      </button>
                      <div>
                        <span id={"detail-library-menu-eyebrow"} className={"detail-eyebrow"}>
                          
                        Choose a format
                      
                        </span>
                        <strong id={"detail-library-menu-title"}>
                          
                        What are you tracking?
                      
                        </strong>
                      </div>
                    </header>
                    <div id={"detail-library-options"} className={"detail-library-options"}></div>
                  </div>
                </div>
                <p id={"detail-library-note"} className={"detail-library-note"} role={"status"} aria-live={"polite"} aria-atomic={"true"}></p>
              </section>
            </aside>
          </article>
          <section id={"detail-media-section"} className={"detail-surface detail-media-section"} aria-labelledby={"detail-media-title"} hidden>
            <header className={"detail-section-heading"}>
              <div>
                <span className={"detail-eyebrow"}>
                  
                Catalogue structure
              
                </span>
                <h2 id={"detail-media-title"}>
                  
                Formats and releases
              
                </h2>
              </div>
              <p>
                
              Every manga publication and anime adaptation
              remains a separate catalogue entry.
            
              </p>
            </header>
            <div className={"detail-media-tab-shell premium-scrollbar"}>
              <div id={"detail-media-tabs"} className={"detail-media-tabs"} role={"tablist"} aria-label={"Choose a title format"}></div>
            </div>
            <div id={"detail-media-panels"} className={"detail-media-panels"}></div>
          </section>
          <section className={"detail-surface detail-about-section"} aria-labelledby={"detail-about-title"}>
            <div className={"detail-about-copy"}>
              <header className={"detail-section-heading detail-section-heading-compact"}>
                <div>
                  <span className={"detail-eyebrow"}>
                    
                  About this title
                
                  </span>
                  <h2 id={"detail-about-title"}>
                    
                  The story
                
                  </h2>
                </div>
              </header>
              <div className={"detail-description-wrap"}>
                <p id={"detail-description"} className={"detail-description"}>
                  
                No description has been added yet.
              
                </p>
              </div>
              <button id={"detail-description-toggle"} className={"detail-description-toggle"} type={"button"} aria-expanded={"false"} hidden>
                
              Show full description
            
              </button>
            </div>
            <aside id={"detail-themes-section"} className={"detail-themes-panel"} aria-labelledby={"detail-themes-title"} hidden>
              <span className={"detail-eyebrow"}>
                
              What it explores
            
              </span>
              <h2 id={"detail-themes-title"}>
                
              Themes
            
              </h2>
              <div id={"detail-themes"} className={"detail-chip-list detail-theme-list"} aria-label={"Themes"}></div>
            </aside>
          </section>
          <section className={"detail-endcap"} aria-label={"More catalogue actions"}>
            <div>
              <span className={"detail-eyebrow"}>
                
              Continue exploring
            
              </span>
              <h2>
                
              Find another story that stays with you
            
              </h2>
            </div>
            <a id={"detail-similar-link"} className={"detail-button detail-button-primary"} href={"search.html"}>
              
            Explore similar titles

            
              <i className={"ti ti-arrow-up-right"} aria-hidden={"true"}></i>
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
