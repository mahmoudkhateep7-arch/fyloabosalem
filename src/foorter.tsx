import logoFooter from './images/images/logo2.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons'

export default function Footer() {
  return (
    <footer className={`bg-gray-700 text-white py-10 px-8`}>
      <div className={`max-w-300 mx-auto bg-grceen-800`}>

        <div className={`flex max-[800px]:justify-center  pb-8`}><img src={logoFooter} alt="" /></div>

        <div className={`flex max-[800px]:flex-col max-[800px]:gap-4`}>
          <div className={`flex flex-col gap-2 flex-2 max-[800px]:items-center  max-[800px]:justify-center`}>
            <div className={`flex items-center gap-2`}><FontAwesomeIcon icon={faPhone}></FontAwesomeIcon> <span>Phone: 12345686</span></div>
            <div className={`flex items-center gap-2`}><FontAwesomeIcon icon={faEnvelope}></FontAwesomeIcon> <span>Email: fake@yaho.com</span></div>
          </div>
          <div className={`flex flex-col gap-2 flex-1 max-[800px]:flex-row max-[800px]:justify-center`}>
            <a className={`capitalize`} href="#">about us</a>
            <a className={`capitalize`} href="#">jobs</a>
            <a className={`capitalize`} href="#">press</a>
            <a className={`capitalize`} href="#">blog</a>

          </div>

          <div className={`flex flex-col gap-2 flex-1  max-[800px]:flex-row  max-[800px]:justify-center`}>
            <a className={`capitalize`} href="#">contact us</a>
            <a className={`capitalize`} href="#">terms</a>
            <a className={`capitalize`} href="#">privcy</a>
          </div>
          <div className={`flex pt-1 gap-2 r flex-1  max-[800px]:justify-center`}>
            <FontAwesomeIcon icon={faFacebook}></FontAwesomeIcon>
            <FontAwesomeIcon icon={faInstagram}></FontAwesomeIcon>
            <FontAwesomeIcon icon={faTwitter}></FontAwesomeIcon>


          </div>

        </div>

      </div>
    </footer>
  )
}
