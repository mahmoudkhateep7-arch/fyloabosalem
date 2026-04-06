import illustration2 from './images/images/illustration-2.svg'
// import bgImage from './images/images/bg-curve-desktop.svg'
import personImg from './images/images/avatar-testimonial.jpg'
import quotesImg from './images/images/icon-quotes.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// Import the specific icon
import { faCircleArrowRight } from '@fortawesome/free-solid-svg-icons';
export default function Card() {
  return (
    <section id={'bg-image'} className={` bg-white  px-8 max-[1000px]:bg-[url('./images/images/bg-curve-mobile.svg')]`}>
      <div id={'container'} className={`py-10`}>

        <div className={`flex gap-10 max-[1000px]:flex-col-reverse max-[1000px]:gap-40    `}>
          <div className={`flex-1 `}>
            <h2 className={`text-4xl  font-bold pb-8 max-[1000px]:text-center max-[1000px]:text-3xl max-[600px]:text-left`}>Stay productive, wherever you are</h2>
            <p className={`py-5 pr-10`}>Never let location be an issue when accessing your files. Fylo has you covered for all of your file storage needs.</p>
            <p className={`py-5 pr-10`}>Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required!</p>
            <a className={`flex max-[1000px]:text-center max-[1000px]:mx-auto max-[1000px]:text-2xl hover:text-black gap-2 items-center border-b-2 w-fit pb-1 text-green-400`} href="#">
              <span>
                See how Fylo works
              </span>
              <FontAwesomeIcon icon={faCircleArrowRight}></FontAwesomeIcon>

            </a>
            <div className={`py-4`}></div>
            <div className={`bg-white p-8 rounded-2xl w-88 max-[1000px]:mx-auto max-[1000px]:w-75`}>
              <img src={quotesImg} alt="quotes" />
              <p className={`text-[16px] py-4`}>Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.</p>
              <div className={`flex  gap-4 items-center`}>
                <img className={`w-10 rounded-full`} src={personImg} alt="person" />
                <div>
                  <h3 className={`text-sm font-bold`}>kyle burta</h3>
                  <p className={`text-[10px]`}>founder & ceo of huddle</p>
                </div>
              </div>
            </div>

          </div>

          <div className={`flex-1  flex flex-col items-center justify-center`}>
            <img className={``} src={illustration2} alt="illustration2" />
          </div>

        </div>

      </div>
    </section>
  )
}