export function LibraryFlowSection() {
  return (
    <section aria-labelledby={"section-3-title"} className={"section section-library-flow"} id={"section-3-library-flow"}>
      <div className={"flow-grid"}>
        <article className={"flow-copy-card"} data-flow-motion={"copy"}>
          <span className={"section-label"} data-flow-motion-item={""}>
            
        Your first step
       
          </span>
          <h2 id={"section-3-title"}>
            <span className={"flow-title-line flow-title-line-primary"} data-flow-motion-item={""}>
              
         Find it. Save
        
            </span>
            <span className={"flow-title-line"} data-flow-motion-item={""}>
              
         it. Keep going.
        
            </span>
          </h2>
          <p data-flow-motion-item={""}>
            
        Search any story you are reading or watching. Add it to your library, then choose where it belongs.
       
          </p>
          <a className={"btn-primary flow-cta"} data-flow-motion-item={""} href={"signup.html"}>
            
        Start your library
       
          </a>
        </article>
        <article aria-label={"Search and add a story"} className={"flow-card flow-search-card"} data-flow-motion={"search"}>
          <div aria-hidden={"true"} className={"flow-card-header"} data-flow-motion-item={""}>
            <div className={"flow-window-controls"}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div className={"flow-search-body"}>
            <form className={"flow-search-form"} data-flow-motion-item={""} data-flow-search-form={""} noValidate>
              <label htmlFor={"home-flow-search"}>
                
          Search your next story
         
              </label>
              <div className={"flow-search-bar"}>
                <input autoComplete={"off"} data-flow-search-input={""} id={"home-flow-search"} name={"q"} placeholder={"Search a book, manga, anime, film, or show"} type={"search"} />
                <button aria-label={"Search"} data-flow-search-button={""} type={"button"}>
                  <i aria-hidden={"true"} className={"ti ti-search"}></i>
                </button>
              </div>
            </form>
            <div className={"flow-search-content"} data-flow-search-content={""}>
              <div aria-label={"Search suggestions"} className={"flow-suggestions"} data-flow-suggestions={""} hidden></div>
              <div className={"flow-search-empty"} data-flow-motion-item={""} data-flow-search-empty={""}>
                <p>
                  
           Type a title to find it and add it to your library.
          
                </p>
              </div>
              <div aria-live={"polite"} className={"flow-result-area"} data-flow-result-area={""}>
                <template id={"flow-result-template"}>
                  <article className={"flow-result-card"} data-flow-result-card={""}>
                    <div className={"flow-result-cover"}>
                      <img alt={"Story cover"} src={""} />
                    </div>
                    <div className={"flow-result-info"}>
                      <h4>
                        
              Story title
             
                      </h4>
                      <p className={"flow-result-creator"}>
                        
              Creator
             
                      </p>
                      <p className={"flow-result-type"}>
                        
              Manga
             
                      </p>
                    </div>
                    <div className={"flow-result-actions"}>
                      <label className={"flow-result-status-control"}>
                        <span className={"sr-only"}>
                          
               Library status
              
                        </span>
                        <select aria-label={"Choose library status"} data-flow-result-status={""}>
                          <option defaultValue={"in-progress"}>
                            
                Reading
               
                          </option>
                          <option defaultValue={"completed"}>
                            
                Completed
               
                          </option>
                          <option defaultValue={"planned"}>
                            
                Planned
               
                          </option>
                          <option defaultValue={"paused"}>
                            
                Paused
               
                          </option>
                          <option defaultValue={"dropped"}>
                            
                Dropped
               
                          </option>
                        </select>
                      </label>
                      <button className={"flow-add-button"} data-flow-add-button={""} type={"button"}>
                        
              Add story
             
                      </button>
                    </div>
                  </article>
                </template>
              </div>
            </div>
          </div>
        </article>
        <article aria-label={"Saved stories preview"} className={"flow-card flow-library-card"} data-flow-motion={"library"}>
          <header className={"flow-library-header"} data-flow-motion-item={""}>
            <div className={"flow-library-heading"}>
              <h3>
                
          Saved stories
         
              </h3>
              <p>
                
          Filter your collection, update progress, and add your own rating.
         
              </p>
            </div>
            <div className={"flow-library-meta"}>
              <span className={"flow-library-count"}>
                <span data-library-count={""}>
                  
           0
          
                </span>
                
          saved
         
              </span>
              <div className={"flow-library-save-notice"} role={"status"}>
                <i aria-hidden={"true"} className={"ti ti-lock"}></i>
                <span>
                  
           Preview mode · Sign up to keep your changes.
          
                </span>
              </div>
            </div>
          </header>
          <div className={"flow-library-body"}>
            <div className={"flow-library-toolbar"} data-flow-motion-item={""}>
              <div aria-labelledby={"library-format-label"} className={"flow-library-filter-group flow-library-filter-group-format"} role={"group"}>
                <span className={"flow-filter-label"} id={"library-format-label"}>
                  
           Format
          
                </span>
                <div aria-label={"Filter saved stories by format"} className={"flow-library-filters"}>
                  <button aria-pressed={"true"} className={"flow-filter active"} data-format-filter={"all"} type={"button"}>
                    
            All
           
                  </button>
                  <button aria-pressed={"false"} className={"flow-filter"} data-format-filter={"manga"} type={"button"}>
                    
            Manga
           
                  </button>
                  <button aria-pressed={"false"} className={"flow-filter"} data-format-filter={"anime"} type={"button"}>
                    
            Anime
           
                  </button>
                </div>
              </div>
              <div aria-labelledby={"library-status-label"} className={"flow-library-filter-group flow-library-filter-group-status"} role={"group"}>
                <span className={"flow-filter-label"} id={"library-status-label"}>
                  
           Status
          
                </span>
                <div aria-label={"Filter saved stories by status"} className={"flow-library-status-filters"}>
                  <button aria-pressed={"true"} className={"flow-status-filter active"} data-status-filter={"all"} type={"button"}>
                    
            All
           
                  </button>
                  <button aria-pressed={"false"} className={"flow-status-filter"} data-status-filter={"in-progress"} type={"button"}>
                    
            Reading
           
                  </button>
                  <button aria-pressed={"false"} className={"flow-status-filter"} data-status-filter={"completed"} type={"button"}>
                    
            Completed
           
                  </button>
                  <button aria-pressed={"false"} className={"flow-status-filter"} data-status-filter={"planned"} type={"button"}>
                    
            Planned
           
                  </button>
                  <button aria-pressed={"false"} className={"flow-status-filter"} data-status-filter={"paused"} type={"button"}>
                    
            Paused
           
                  </button>
                  <button aria-pressed={"false"} className={"flow-status-filter"} data-status-filter={"dropped"} type={"button"}>
                    
            Dropped
           
                  </button>
                </div>
              </div>
              <div className={"flow-sort-controls"}>
                <span className={"sr-only"} id={"library-sort-label"}>
                  
           Sort saved stories
          
                </span>
                <div className={"flow-sort-menu"} data-sort-menu={""}>
                  <button aria-expanded={"false"} aria-haspopup={"listbox"} aria-labelledby={"\n                    library-sort-label\n                    library-sort-value\n                    "} className={"flow-sort-trigger"} data-sort-trigger={""} type={"button"}>
                    <i aria-hidden={"true"} className={"ti ti-arrows-sort"}></i>
                    <span data-sort-label={""} id={"library-sort-value"}>
                      
             Recently added
            
                    </span>
                    <i aria-hidden={"true"} className={"ti ti-chevron-down flow-sort-chevron"}></i>
                  </button>
                  <div aria-labelledby={"library-sort-label"} className={"flow-sort-options"} data-sort-options={""} hidden role={"listbox"}>
                    <button aria-selected={"true"} className={"flow-sort-option is-selected"} data-sort-option={""} data-sort-option-label={"Recently added"} data-sort-value={""} role={"option"} type={"button"}>
                      
             Recently added
            
                    </button>
                    <button aria-selected={"false"} className={"flow-sort-option"} data-sort-option={""} data-sort-option-label={"Title A–Z"} data-sort-value={"title-asc"} role={"option"} type={"button"}>
                      
             Title A–Z
            
                    </button>
                    <button aria-selected={"false"} className={"flow-sort-option"} data-sort-option={""} data-sort-option-label={"Title Z–A"} data-sort-value={"title-desc"} role={"option"} type={"button"}>
                      
             Title Z–A
            
                    </button>
                    <button aria-selected={"false"} className={"flow-sort-option"} data-sort-option={""} data-sort-option-label={"Rating: high to low"} data-sort-value={"rating-desc"} role={"option"} type={"button"}>
                      
             Rating: high to low
            
                    </button>
                    <button aria-selected={"false"} className={"flow-sort-option"} data-sort-option={""} data-sort-option-label={"Rating: low to high"} data-sort-value={"rating-asc"} role={"option"} type={"button"}>
                      
             Rating: low to high
            
                    </button>
                  </div>
                  <select aria-hidden={"true"} data-library-sort={""} hidden id={"library-sort-select"} tabIndex={-1}>
                    <option defaultValue={""}>
                      
             Recently added
            
                    </option>
                    <option defaultValue={"title-asc"}>
                      
             Title A–Z
            
                    </option>
                    <option defaultValue={"title-desc"}>
                      
             Title Z–A
            
                    </option>
                    <option defaultValue={"rating-desc"}>
                      
             Rating: high to low
            
                    </option>
                    <option defaultValue={"rating-asc"}>
                      
             Rating: low to high
            
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div aria-hidden={"true"} className={"flow-library-list-header"} data-flow-motion-item={""}>
              <span>
                
          Story
         
              </span>
              <span>
                
          Formats
         
              </span>
              <span>
                
          Status
         
              </span>
              <span>
                
          Your rating
         
              </span>
            </div>
            <div aria-label={"Saved stories. Scroll inside this panel to view every saved title."} className={"flow-library-viewport"} data-library-viewport={""} data-scrollable={"false"} role={"region"} tabIndex={0}>
              <div className={"flow-library-empty"} data-flow-motion-item={""} data-library-empty={""}>
                <div className={"flow-empty-content"}>
                  <i aria-hidden={"true"} className={"ti ti-books"}></i>
                  <p>
                    
            Search and add something above. Your saved stories will appear here.
           
                  </p>
                </div>
              </div>
              <div aria-label={"Saved stories"} aria-live={"polite"} className={"flow-library-list"} data-library-list={""}></div>
              <a className={"flow-library-more"} data-library-more={""} hidden href={"library.html"}>
                
          View full library
          
                <span aria-hidden={"true"}>
                  
           →
          
                </span>
                <span className={"sr-only"}>
                  <span data-library-hidden-count={""}>
                    
            0
           
                  </span>
                  
           additional stories
          
                </span>
              </a>
            </div>
            <template id={"flow-library-row-template"}>
              <article className={"flow-library-row"} data-library-row={""}>
                <div className={"flow-library-story-cell"}>
                  <div className={"flow-library-row-cover"}>
                    <img alt={"Story cover"} data-library-cover={""} src={""} />
                  </div>
                  <div className={"flow-library-row-info"}>
                    <h4 data-library-title={""}>
                      
             Story title
            
                    </h4>
                    <p data-library-creator={""}>
                      
             Creator
            
                    </p>
                  </div>
                </div>
                <div className={"flow-library-row-format"} data-library-format={""}></div>
                <div className={"flow-library-row-status"}>
                  <div className={"flow-select-shell flow-status-select-shell"}>
                    <i aria-hidden={"true"} className={"ti ti-progress-check"}></i>
                    <select aria-label={"Change status"} data-library-status={""} name={"library_status"}>
                      <option defaultValue={"in-progress"}>
                        
              Reading
             
                      </option>
                      <option defaultValue={"completed"}>
                        
              Completed
             
                      </option>
                      <option defaultValue={"planned"}>
                        
              Planned
             
                      </option>
                      <option defaultValue={"paused"}>
                        
              Paused
             
                      </option>
                      <option defaultValue={"dropped"}>
                        
              Dropped
             
                      </option>
                    </select>
                  </div>
                </div>
                <div className={"flow-library-row-rating"}>
                  <label>
                    <span className={"sr-only"}>
                      
             Your personal rating from 0 to 10
            
                    </span>
                    <i aria-hidden={"true"} className={"ti ti-star flow-rating-star"} data-library-rating-icon={""}></i>
                    <input aria-label={"Your personal rating from 0 to 10"} data-library-rating={""} inputMode={"decimal"} max={"10"} min={"0"} placeholder={"—"} step={"0.1"} type={"number"} />
                    <span className={"flow-rating-scale"}>
                      
             /10
            
                    </span>
                  </label>
                </div>
              </article>
            </template>
          </div>
        </article>
      </div>
    </section>
  );
}
