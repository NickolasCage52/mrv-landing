'use client'

import { useRef } from 'react'

import styles from './media.module.css'

export default function Screenshot({ file, alt }: { file: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const src = '/mrv/' + (file.endsWith('.jpg') ? file : file + '.webp')
  return <>
    <button type="button" className={styles.preview} aria-label={'Увеличить изображение — ' + alt}
      aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <img src={src} alt={alt} loading="lazy" />
      <span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/></svg></span>
    </button>
    <dialog ref={dialog} aria-label={alt} className={styles.viewer}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <div className={styles.toolbar}>
        <span>{alt}</span>
        <button type="button" aria-label="Закрыть изображение" onClick={() => dialog.current?.close()}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      </div>
      <img src={src} alt={alt} loading="lazy" />
    </dialog>
  </>
}
