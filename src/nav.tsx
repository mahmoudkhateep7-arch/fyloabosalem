import siteLogo from './images/images/logo.svg'
const arrayOf3Objects = [
  { id: 1, name: 'features' },
  { id: 2, name: 'Team' },
  { id: 3, name: 'Sign out' }

]
export default function Nav() {
  return (
    <header id={`home `} className={`bg-white px-8`}>
      <div id={`container`} >
        <div className={` flex flex-wrap pt-10 gap-5 max-[500px]:flex-col  pb-6  justify-between items-center`}>  {/*parent of left and right >> make flex  */}

          <div ><img src={siteLogo} alt="logo" /></div>

          <div className={`flex gap-4 px-10`}>
            {arrayOf3Objects.map((item) => {
              return (
                <a className={``} href={`#${item.name}`} key={item.id}>{item.name}</a>
              )
            })}
          </div>

        </div>

      </div>
    </header>
  )
}