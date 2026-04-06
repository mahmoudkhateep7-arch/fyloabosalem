import siteIllustrationimg from './images/images/illustration-1.svg'
export default function Hero() {
  return (
    <section className={`py-20 px-8  bg-white `}>
      <div id={'container'}>
        <div className={`flex gap-10   max-[1000px]:flex-col-reverse `}> { /**paren of left and right */}

          <div className={`flex-1  flex flex-col `}>
            <h2 className={`text-4xl leading-[1.4] font-semibold pr-3`}>All your files in one secure location, accessible anywhere.</h2>
            <p className={`py-8`}>Fylo stores your most important files in one secure location. Access them wherever you need, share and collaborate with friends, family, and co-workers.</p>
            <div className={`flex flex-wrap  gap-4 items-center`}>
              <input className={`py-3 px-4 max-[1000px]:w-full text-2xl w-75 border outline-none`} type="text" placeholder={'enter your emial'} />
              <button className={`py-3 flex max-[1000px]:w-full justify-center  border text-2xl cursor-pointer w-37.5 whitespace-nowrap`}>Get Started</button>
            </div>
          </div>
          <div className={`flex-1  flex flex-col items-center justify-center`}>

            <img className={` w-full`} src={siteIllustrationimg} alt="site Illustration img" /></div>

        </div>
      </div>

    </section>
  )
}