import './TermWindow.css'

// A classic grey "system message" dialog window for the lobby popups.
function TermWindow({ title, onClose, children }) {
  return (
    <div className="term" role="dialog" aria-label={title}>
      <div className="term__bar">
        <span className="term__title">{title}</span>
        <button type="button" className="term__x" onClick={onClose} aria-label="Close">&#10005;</button>
      </div>
      <div className="term__body">{children}</div>
    </div>
  )
}

export default TermWindow
