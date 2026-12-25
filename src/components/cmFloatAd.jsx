/**
 * CMFloatAd
 *
 * Floating branding banner – hover to expand full contact details.
 * Modified for Exeter College by Simon Rundell, Dept of Cybersecurity and Digital Technologies.
 *
 * SELF CONTAINED COMPONENT - DO NOT SPLIT UP.
 * This file is dropped as-is into other projects, so it must not depend on
 * this project's stylesheet (src/styles/app.css) or any other external CSS.
 * All of its styling lives in the CM_FLOAT_AD_CSS string below and is
 * injected via a <style> tag when the component renders. If you add or
 * change styling for this component, edit CM_FLOAT_AD_CSS here - do not
 * move any of it into app.css or another shared stylesheet.
 *
 * @param {Object} props
 * @param {string} [props.color='#334155']   - Text / icon colour.
 * @param {string} [props.bgColor='#f8fafc'] - Banner background colour.
 * @returns {JSX.Element}
 * @license CC BY-NC-SA 4.0 https://creativecommons.org/licenses/by-nc-sa/4.0/
 */

import { useState, useEffect } from 'react';

const CM_FLOAT_AD_CSS = `
.cm-float-ad {
  position: fixed;
  right: 14px;
  bottom: 14px;
  z-index: 25;
  background: var(--cm-bg, #f8fafc);
  color: var(--cm-color, #334155);
  border: 1px solid #d6dce2;
  border-radius: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.08);
  padding: 6px 10px;
  max-width: 108px;
  /* Not in the transition list: it should snap to whatever height the
     content needs, not visibly grow/shrink in sync with the width slide.
     Only max-width (and border-radius) animate, so the badge reads as
     opening sideways rather than growing downward. */
  max-height: 49px;
  overflow: hidden;
  font-size: 11px;
  line-height: 1.4;
  /* transition: max-width 0.35s ease, border-radius 0.35s ease;*/
  transition: max-width 2s ease, border-radius 2s ease;
}

.cm-float-ad--hovered {
  max-width: min(530px, calc(100vw - 28px));
  max-height: 600px;
  border-radius: 12px;
}

.cm-float-ad__content {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

/* Deliberately still nowrap on hover: if it switched to wrap, the paragraph
   would re-flow across a different number of lines at every intermediate
   width as the 2s max-width transition plays, making the badge visibly grow
   and shrink in height throughout the slide instead of just widening. */
.cm-float-ad--hovered .cm-float-ad__content span {
  flex: 1 1 0%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cm-float-ad__content--column {
  flex-direction: column;
  align-items: flex-start;
  white-space: normal;
}

.cm-float-ad__logo {
  display: block;
  flex-shrink: 0;
}

.cm-float-ad__link {
  color: inherit;
  font-weight: bold;
}

.cm-float-ad__mobile-detail {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 4px;
  /* Always mounted (see render comment below), so it must collapse itself:
     relying only on the outer box's max-height would still let a sliver of
     these stacked lines peek through, vertically centred in the clipped
     row, while collapsed. */
  max-height: 0;
  overflow: hidden;
}

.cm-float-ad--mobile {
  max-width: 158px;
}

.cm-float-ad--mobile-expanded {
  max-width: calc(100vw - 24px);
  max-height: 600px;
  border-radius: 12px;
  white-space: normal;
}

.cm-float-ad--mobile-expanded .cm-float-ad__mobile-detail {
  max-height: 200px;
}
`;

const CM_LOGO =
  `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAABUCAYAAADOF9jcAAAErWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgogPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgeG1sbnM6dGlmZj0iaHR0cDovL25zLmFkb2JlLmNvbS90aWZmLzEuMC8iCiAgICB4bWxuczpleGlmPSJodHRwOi8vbnMuYWRvYmUuY29tL2V4aWYvMS4wLyIKICAgIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIKICAgIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIKICAgIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIgogICAgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIKICAgdGlmZjpJbWFnZUxlbmd0aD0iODQiCiAgIHRpZmY6SW1hZ2VXaWR0aD0iMjA0IgogICB0aWZmOlJlc29sdXRpb25Vbml0PSIyIgogICB0aWZmOlhSZXNvbHV0aW9uPSIyMjAvMSIKICAgdGlmZjpZUmVzb2x1dGlvbj0iMjIwLzEiCiAgIGV4aWY6UGl4ZWxYRGltZW5zaW9uPSIyMDQiCiAgIGV4aWY6UGl4ZWxZRGltZW5zaW9uPSI4NCIKICAgZXhpZjpDb2xvclNwYWNlPSIxIgogICBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIgogICBwaG90b3Nob3A6SUNDUHJvZmlsZT0ic1JHQiBJRUM2MTk2Ni0yLjEiCiAgIHhtcDpNb2RpZnlEYXRlPSIyMDI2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`;

export default function CMFloatAd({ color = '#334155', bgColor = '#f8fafc' }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile,  setIsMobile]  = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <div
      className={['cm-float-ad', isHovered && (isMobile ? 'cm-float-ad--mobile-expanded' : 'cm-float-ad--hovered'), isMobile && 'cm-float-ad--mobile'].filter(Boolean).join(' ')}
      style={{ '--cm-bg': bgColor, '--cm-color': color }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <style>{CM_FLOAT_AD_CSS}</style>
      <div className={['cm-float-ad__content', isMobile && isHovered && 'cm-float-ad__content--column'].filter(Boolean).join(' ')}>
        {/* 85x35 preserves the source logo's native 137:56 aspect ratio. */}
        <img alt="Exeter College" src={CM_LOGO} height="35" width="85" className="cm-float-ad__logo" />
        {!isMobile && (
          <span>
            &copy; {currentYear} Designed and Created by Simon Rundell, Dept of Cybersecurity and Digital Technologies,
            Exeter College, Hele Road, Exeter EX4 4JS. | Tel: 01392 400500 | eMail:{' '}
            <a href="mailto:simonrundell@exe-coll.ac.uk" className="cm-float-ad__link">
              simonrundell@exe-coll.ac.uk
            </a>
          </span>
        )}
        {/* Always mounted (not gated on isHovered) so the collapse keeps the
            content wider than the shrinking max-width throughout the 2s
            transition; unmounting it on mouseleave would shrink the box's
            natural content width instantly, making it snap shut instead of
            animating closed like the expand does. */}
        {isMobile && (
          <div className="cm-float-ad__mobile-detail">
            <span>&copy; {currentYear} Simon Rundell, Dept of Cybersecurity and Digital Technologies</span>
            <span>Exeter College, Hele Road, Exeter EX4 4JS.</span>
            <span>Tel: 01392 400500</span>
            <a href="mailto:simonrundell@exe-coll.ac.uk" className="cm-float-ad__link">
              simonrundell@exe-coll.ac.uk
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
