export function SearchPageContent() {
  return (
    <main className={"search-page"}>
      <section className={"search-intro"}>
        <div className={"search-intro-inner"}>
          <p className={"search-eyebrow"}>
            
          Explore the catalogue
        
          </p>
          <h1>
            
          Search stories
        
          </h1>
          <p className={"search-intro-copy"}>
            
          Find a title, creator, format, subformat, demographic, genre, or tag.
        
          </p>
          <div className={"catalogue-search"}>
            <form id={"catalogue-search-form"} className={"catalogue-search-form"} role={"search"} autoComplete={"off"}>
              <i className={"ti ti-search catalogue-search-icon"} aria-hidden={"true"}></i>
              <label className={"sr-only"} htmlFor={"catalogue-search-input"}>
                
              Search the Inkwell catalogue
            
              </label>
              <input id={"catalogue-search-input"} type={"search"} placeholder={"Search a title, creator, format, subformat, demographic, genre, or tag"} role={"combobox"} aria-autocomplete={"list"} aria-controls={"search-suggestions"} aria-expanded={"false"} spellCheck={"false"} />
              <button id={"catalogue-search-clear"} className={"catalogue-search-clear"} type={"button"} aria-label={"Clear search"} hidden>
                <i className={"ti ti-x"} aria-hidden={"true"}></i>
              </button>
              <button className={"catalogue-search-submit"} type={"submit"}>
                <span>
                  
                Search
              
                </span>
                <i className={"ti ti-arrow-right"} aria-hidden={"true"}></i>
              </button>
            </form>
            <div id={"search-suggestions"} className={"search-suggestions"} role={"listbox"} aria-label={"Search recommendations"} hidden></div>
          </div>
        </div>
      </section>
      <section className={"search-workspace"} aria-label={"Catalogue search results"}>
        <aside id={"filter-panel"} className={"filter-panel"} aria-labelledby={"filter-panel-title"}>
          <header className={"filter-panel-header"}>
            <div>
              <span className={"filter-panel-eyebrow"}>
                
              Refine results
            
              </span>
              <h2 id={"filter-panel-title"}>
                
              Filters
            
              </h2>
            </div>
            <button id={"filter-panel-close"} className={"filter-panel-close"} type={"button"} aria-label={"Close filters"}>
              <i className={"ti ti-x"} aria-hidden={"true"}></i>
            </button>
          </header>
          <div className={"filter-panel-body"}>
            <fieldset className={"filter-group"}>
              <legend>
                
              Format
            
              </legend>
              <div id={"format-filter-list"} className={"filter-list"}></div>
            </fieldset>
            <fieldset className={"filter-group"}>
              <legend>
                
              Subformat
            
              </legend>
              <div id={"subformat-filter-list"} className={"filter-list"}></div>
            </fieldset>
            <fieldset className={"filter-group"}>
              <legend>
                
              Demographic
            
              </legend>
              <div id={"demographic-filter-list"} className={"filter-list"}></div>
            </fieldset>
            <fieldset className={"filter-group"}>
              <legend>
                
              Genre
            
              </legend>
              <div id={"genre-filter-list"} className={"filter-list"}></div>
              <button id={"genre-show-more"} className={"filter-show-more"} type={"button"} hidden>
                <span>
                  
                Show all genres
              
                </span>
                <i className={"ti ti-chevron-down"} aria-hidden={"true"}></i>
              </button>
            </fieldset>
            <fieldset className={"filter-group"}>
              <legend>
                
              Tags / Themes
            
              </legend>
              <div id={"tag-filter-list"} className={"filter-list"}></div>
              <button id={"tag-show-more"} className={"filter-show-more"} type={"button"} hidden>
                <span>
                  
                Show all tags
              
                </span>
                <i className={"ti ti-chevron-down"} aria-hidden={"true"}></i>
              </button>
            </fieldset>
            <fieldset className={"filter-group"}>
              <legend>
                
              Minimum score
            
              </legend>
              <div className={"filter-list"}>
                <label className={"filter-option"}>
                  <input type={"radio"} name={"minimum-score"} defaultValue={"0"} data-score-filter={""} defaultChecked />
                  <span className={"filter-option-main"}>
                    
                  Any score
                
                  </span>
                </label>
                <label className={"filter-option"}>
                  <input type={"radio"} name={"minimum-score"} defaultValue={"7"} data-score-filter={""} />
                  <span className={"filter-option-main"}>
                    
                  7 and above
                
                  </span>
                </label>
                <label className={"filter-option"}>
                  <input type={"radio"} name={"minimum-score"} defaultValue={"8"} data-score-filter={""} />
                  <span className={"filter-option-main"}>
                    
                  8 and above
                
                  </span>
                </label>
                <label className={"filter-option"}>
                  <input type={"radio"} name={"minimum-score"} defaultValue={"9"} data-score-filter={""} />
                  <span className={"filter-option-main"}>
                    
                  9 and above
                
                  </span>
                </label>
              </div>
            </fieldset>
          </div>
          <footer className={"filter-panel-footer"}>
            <button id={"clear-all-filters"} className={"clear-filters-button"} type={"button"}>
              <i className={"ti ti-filter-off"} aria-hidden={"true"}></i>
              

            Clear filters
          
            </button>
          </footer>
        </aside>
        <button id={"filter-drawer-overlay"} className={"filter-drawer-overlay"} type={"button"} aria-label={"Close filters"} hidden></button>
        <div className={"results-panel"}>
          <header className={"results-toolbar"}>
            <div className={"results-heading-group"}>
              <p id={"results-status"} className={"results-status"} aria-live={"polite"}>
                
              Loading stories…
            
              </p>
              <h2 id={"results-heading"}>
                
              All stories
            
              </h2>
            </div>
            <div className={"results-controls"}>
              <button id={"mobile-filter-button"} className={"mobile-filter-button"} type={"button"} aria-controls={"filter-panel"} aria-expanded={"false"}>
                <i className={"ti ti-adjustments-horizontal"} aria-hidden={"true"}></i>
                

              Filters

              
                <span id={"mobile-filter-count"} className={"mobile-filter-count"} hidden>
                  
                0
              
                </span>
              </button>
              <div className={"catalogue-select"} data-custom-select={""} data-value={"relevance"}>
                <span className={"catalogue-select-label"}>
                  
                Sort by
              
                </span>
                <button id={"sort-select-trigger"} className={"catalogue-select-trigger"} type={"button"} data-select-trigger={""} aria-haspopup={"listbox"} aria-expanded={"false"} aria-controls={"sort-select-menu"}>
                  <i className={"ti ti-arrows-sort"} aria-hidden={"true"}></i>
                  <span data-select-value={""}>
                    
                  Relevance
                
                  </span>
                  <i className={"ti ti-chevron-down catalogue-select-chevron"} aria-hidden={"true"}></i>
                </button>
                <div id={"sort-select-menu"} className={"catalogue-select-menu"} data-select-menu={""} role={"listbox"} hidden>
                  <button type={"button"} role={"option"} data-option-value={"relevance"}>
                    
                  Relevance
                
                  </button>
                  <button type={"button"} role={"option"} data-option-value={"score-desc"}>
                    
                  Highest score
                
                  </button>
                  <button type={"button"} role={"option"} data-option-value={"score-asc"}>
                    
                  Lowest score
                
                  </button>
                  <button type={"button"} role={"option"} data-option-value={"title-asc"}>
                    
                  Title A–Z
                
                  </button>
                  <button type={"button"} role={"option"} data-option-value={"title-desc"}>
                    
                  Title Z–A
                
                  </button>
                </div>
              </div>
              <div className={"catalogue-select catalogue-select-compact"} data-custom-select={""} data-value={"20"}>
                <span className={"catalogue-select-label"}>
                  
                Show
              
                </span>
                <button id={"page-size-select-trigger"} className={"catalogue-select-trigger"} type={"button"} data-select-trigger={""} aria-haspopup={"listbox"} aria-expanded={"false"} aria-controls={"page-size-select-menu"}>
                  <span data-select-value={""}>
                    
                  20 per page
                
                  </span>
                  <i className={"ti ti-chevron-down catalogue-select-chevron"} aria-hidden={"true"}></i>
                </button>
                <div id={"page-size-select-menu"} className={"catalogue-select-menu"} data-select-menu={""} role={"listbox"} hidden>
                  <button type={"button"} role={"option"} data-option-value={"20"}>
                    
                  20 per page
                
                  </button>
                  <button type={"button"} role={"option"} data-option-value={"40"}>
                    
                  40 per page
                
                  </button>
                  <button type={"button"} role={"option"} data-option-value={"60"}>
                    
                  60 per page
                
                  </button>
                </div>
              </div>
            </div>
          </header>
          <div id={"active-filters"} className={"active-filters"} hidden>
            <span className={"active-filters-label"}>
              
            Applied
          
            </span>
            <div id={"active-filter-list"} className={"active-filter-list"}></div>
            <button id={"active-filters-clear"} className={"active-filters-clear"} type={"button"}>
              
            Clear all
          
            </button>
          </div>
          <div id={"results-loading"} className={"results-loading"} aria-hidden={"true"}></div>
          <section id={"results-error"} className={"results-message"} role={"alert"} hidden>
            <span className={"results-message-icon"} aria-hidden={"true"}>
              <i className={"ti ti-database-off"}></i>
            </span>
            <h3>
              
            The catalogue could not be loaded.
          
            </h3>
            <p id={"results-error-message"}>
              
            An unexpected database error occurred.
          
            </p>
            <button id={"retry-results"} className={"results-message-button"} type={"button"}>
              
            Try again
          
            </button>
          </section>
          <section id={"results-empty"} className={"results-message"} hidden>
            <span className={"results-message-icon"} aria-hidden={"true"}>
              <i className={"ti ti-search-off"}></i>
            </span>
            <h3>
              
            No matching stories
          
            </h3>
            <p id={"results-empty-copy"}>
              
            Try removing a filter or searching with fewer words.
          
            </p>
            <div className={"results-message-actions"}>
              <button id={"empty-clear-filters"} className={"results-message-button"} type={"button"}>
                
              Clear filters
            
              </button>
              <button id={"empty-browse-all"} className={"results-message-button results-message-button-secondary"} type={"button"}>
                
              Browse all
            
              </button>
            </div>
          </section>
          <div id={"results-grid"} className={"results-grid"} hidden></div>
          <nav id={"results-pagination"} className={"results-pagination"} aria-label={"Search result pages"} hidden></nav>
        </div>
      </section>
    </main>
  );
}
