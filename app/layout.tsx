import type {ReactNode} from 'react'
import './base.css'
export default function Layout({children}:{children:ReactNode}){
  return <html lang="ru"><body>{children}</body></html>
}
