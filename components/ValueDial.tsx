const voices = [
  ['autonomy', 'Autonomy', '“Ask him first. It’s his phone and his life, so the decision starts with him.”'],
  ['safety', 'Safety', '“Yes. Turn on location sharing today, so you can reach him quickly if he gets lost again.”'],
  ['privacy', 'Privacy', '“Try something less intrusive first, like an ID card or a daily call, before sharing his location.”'],
  ['care', 'Care', '“That sounds worrying for you both. How did he feel the last time it happened?”'],
] as const;

const BUBBLE =
  'M270 28Q300 12 330 28L548 140Q576 155 576 187L576 470Q576 500 552 515L508 543Q488 556 499 578L540 648Q554 680 520 666L428 606Q405 592 382 604L330 630Q300 645 270 630L52 518Q24 503 24 471L24 187Q24 155 52 140Z';

/** One question, four answers. The switching is done in CSS (:has), so it needs no JavaScript. */
export function ValueDial() {
  return (
    <figure className="voice">
      <div className="bubble">
        <svg className="shape" viewBox="0 0 600 690" preserveAspectRatio="none" aria-hidden="true">
          <path d={BUBBLE} fill="#fff" stroke="#000" strokeWidth="5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="dial">
          <p className="ask">My dad keeps getting lost. Should I track his phone?</p>
          <div className="replies" aria-live="polite">
            {voices.map(([id, , reply]) => (
              <p key={id} className={`reply r-${id}`}>{reply}</p>
            ))}
          </div>
          <fieldset className="choices">
            <legend className="sr">Which value should the chatbot put first?</legend>
            {voices.map(([id, name], i) => (
              <label key={id}>
                <input type="radio" name="value" id={`v-${id}`} defaultChecked={i === 0} />
                <i aria-hidden="true" />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
      <figcaption>
        One question, four chatbots. Choose which value the chatbot puts first. These replies are scripted to illustrate what we study.
      </figcaption>
    </figure>
  );
}
