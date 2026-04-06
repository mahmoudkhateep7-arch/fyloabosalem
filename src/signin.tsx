export default function Signin() {
  return (
    <section className={`bg-white/90  px-8`}>
      <div className={`max-w-300 mx-auto`}>
        <div className={`flex gap-10 py-20 max-[1000px]:flex-col max-[1000px]:text-center`}> {/*parent of left and right*/}

          <div className={`flex flex-1  flex-col gap-4`}>
            <h2 className={`text-3xl `}>Get early access today</h2>
            <p className={`pr-16 max-[1000px]:bg-amber-400 max-[1000px]:pr-0`}>It only takes a minute to sign up and our free starter tier is extremely generous. If you have any questions, our support team would be happy to help you.</p>
          </div>

          <div className={`flex flex-1  flex-col gap-4`}>
            <input className={`py-3 px-4 text-2xl w-[90%] max-[1000px]:w-full max-[1000px]:mx-auto bg-gray-600 text-white  border outline-none`} type="text" placeholder={'enter your emial'} />

            <button className={`py-3 flex justify-center max-[1000px]:mx-auto  bg-gray-600 border  text-white text-2xl cursor-pointer w-1/2 whitespace-nowrap`}>Get Started</button>

          </div>

        </div>
      </div>
    </section>
  )
}