export function StoryCardTemplate() {
  return (
    <template id={"story-card-template"}>
      <article className={"story-card"}>
        <a className={"story-card-cover"} data-story-link={""} href={"#"}>
          <img data-story-cover={""} src={""} alt={""} width={"480"} height={"720"} loading={"lazy"} decoding={"async"} />
          <span className={"story-card-cover-fallback"} aria-hidden={"true"}>
            <i className={"ti ti-book-2"}></i>
          </span>
          <span className={"story-card-format"} data-story-format={""}></span>
        </a>
        <div className={"story-card-body"}>
          <div className={"story-card-heading"}>
            <div className={"story-card-title-group"}>
              <h3>
                <a data-story-title={""} data-story-link={""} href={"#"}></a>
              </h3>
              <p data-story-creator={""}></p>
            </div>
            <span className={"story-card-score"} data-story-score-wrap={""}>
              <i className={"ti ti-star-filled"} aria-hidden={"true"}></i>
              <span data-story-score={""}></span>
            </span>
          </div>
          <p className={"story-card-description"} data-story-description={""}></p>
          <div className={"story-card-genres"} data-story-genres={""}></div>
          <a className={"story-card-action"} data-story-link={""} href={"#"}>
            
          View story

          
            <i className={"ti ti-arrow-up-right"} aria-hidden={"true"}></i>
          </a>
        </div>
      </article>
    </template>
  );
}
