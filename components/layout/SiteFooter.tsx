export function SiteFooter() {
  return (
    <footer className={"site-footer"} data-site-footer={""} data-site-footer-reveal={""}>
      <div className={"site-footer__container"}>
        <div className={"site-footer__grid"}>
          <div className={"site-footer__brand site-footer__reveal-item"}>
            <a aria-label={"Inkwell home"} className={"site-footer__brand-link"} href={"index.html"}>
              <span className={"site-footer__brand-icon"}>
                <i aria-hidden={"true"} className={"ti ti-book-2"}></i>
              </span>
              <span className={"site-footer__brand-name"}>
                
        Inkwell
       
              </span>
            </a>
            <p>
              
       A story library for the quotes, moments, characters, and thoughts that stayed with you.
      
            </p>
            <span className={"site-footer__tagline"}>
              
       Remember stories by how they felt.
      
            </span>
          </div>
          <nav aria-labelledby={"footer-explore-title"} className={"site-footer__nav site-footer__reveal-item"}>
            <h2 id={"footer-explore-title"}>
              
       Explore
      
            </h2>
            <ul>
              <li>
                <a href={"search.html"}>
                  
         Search stories
        
                </a>
              </li>
              <li>
                <a href={"social.html"}>
                  
         Explore readers
        
                </a>
              </li>
              <li>
                <a href={"#faq"}>
                  
         Frequently asked questions
        
                </a>
              </li>
            </ul>
          </nav>
          <nav aria-labelledby={"footer-account-title"} className={"site-footer__nav site-footer__reveal-item"}>
            <h2 id={"footer-account-title"}>
              
       Account
      
            </h2>
            <ul>
              <li>
                <a href={"signup.html"}>
                  
         Create an account
        
                </a>
              </li>
              <li>
                <a href={"login.html"}>
                  
         Log in
        
                </a>
              </li>
              <li>
                <a href={"library.html"}>
                  
         My Library
        
                </a>
              </li>
            </ul>
          </nav>
          <nav aria-labelledby={"footer-inkwell-title"} className={"site-footer__nav site-footer__reveal-item"}>
            <h2 id={"footer-inkwell-title"}>
              
       Inkwell
      
            </h2>
            <ul>
              <li>
                <a href={"index.html"}>
                  
         Homepage
        
                </a>
              </li>
              <li>
                <a href={"#faq"}>
                  
         Frequently asked questions
        
                </a>
              </li>
              <li>
                <a href={"#start-your-library"}>
                  
         Start your library
        
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className={"site-footer__bottom site-footer__reveal-item"}>
          <span>
            
      ©
      
            <span data-current-year={""}>
              
       2026
      
            </span>
            
      Inkwell. Made for people who carry stories with them.
     
          </span>
          <span>
            
      Designed with privacy, clarity, and reduced motion in mind.
     
          </span>
        </div>
      </div>
    </footer>
  );
}
