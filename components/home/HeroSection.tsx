export function HeroSection() {
  return (
    <section className={"hero"}>
      <div className={"hero-left"}>
        <span className={"hero-label"}>
          
       Beyond a simple rating
      
        </span>
        <h1 className={"hero-title"}>
          <span className={"hero-title-line"}>
            
        Some stories
       
          </span>
          <span className={"hero-title-line"}>
            
        leave a mark.
       
          </span>
        </h1>
        <h2 className={"hero-subtitle"}>
          
       Every story you read becomes part of you.
       
          <br />
          
       Remember it and share it.
      
        </h2>
        <p className={"hero-p"}>
          
       Log what you read, save what hit you, write what it meant to you. Because the same story speaks differently to every person who lives it.
      
        </p>
        <div className={"hero-buttons"}>
          <a className={"hero-btn-primary"} href={"auth.html"}>
            
        Join Inkwell
       
          </a>
          <a className={"hero-btn-ghost"} href={"search.html"}>
            
        Start Exploring
       
          </a>
        </div>
        <p className={"hero-proof"}>
          
       For readers, watchers, and anyone who remembers stories by how they felt.
      
        </p>
      </div>
      <div className={"hero-right"}>
        <div className={"card-effect"}>
          <div className={"card-glare"}></div>
          <div className={"card-cover-side"}>
            <img alt={""} className={"card-cover-img"} id={"card-cover"} src={""} />
          </div>
          <div className={"card-info-side"}>
            <span className={"card-type"} id={"card-type"}></span>
            <h3 className={"card-title"} id={"card-title"}></h3>
            <p className={"card-author"} id={"card-author"}></p>
            <div className={"card-score"}>
              <span className={"card-star"}>
                
          ★
         
              </span>
              <span id={"card-score"}></span>
              <span className={"card-max-score"}>
                
          /10
         
              </span>
            </div>
            <div className={"card-buttons"}>
              <button className={"card-btn"}>
                
          Quotes
         
              </button>
              <button className={"card-btn"}>
                
          Moments
         
              </button>
              <button className={"card-btn"}>
                
          Characters
         
              </button>
              <button className={"card-btn"}>
                
          Notes
         
              </button>
              <button className={"card-btn"}>
                
          Thoughts
         
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
