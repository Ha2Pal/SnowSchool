import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Dialog({ title, children, onClose, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current,
      trigger = document.activeElement
    node.showModal()
    document.body.classList.add('modal-open')
    return () => {
      node.close()
      document.body.classList.remove('modal-open')
      trigger?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      className={'sheet ' + className}
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="sheet-inner">
        <button
          type="button"
          aria-label="Закрыть"
          onClick={onClose}
          className="dismiss"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
