import {useState} from "react";
import arrowLeft from '../assets/arrow-left.svg'
import arrowright from '../assets/arrow-right.svg'
import Sliderdata from "../data/data.js";
import {useTheme} from "../context/ThemeContext.jsx";
export default  function Slider(){


    /*------------------------------------------ Creation du state Slider---------------------------------*/
    const [Slider, setSlider] = useState(1)
    /*------------------------------------------ Creation du state Slider---------------------------------*/



    /*------------------------------------------ on recupere isDark et toggleDark---------------------------------*/
    const {isDark, toggleDark} = useTheme()
    /*------------------------------------------ on recupere isDark et toggleDark---------------------------------*/




    /*------------------------------------------ function prev pour le bouton left---------------------------------*/
    const handleLeft = () => {
        setSlider(prev => prev <= 1 ? Sliderdata.length : prev - 1)
    }
    /*------------------------------------------ function prev pour le bouton left---------------------------------*/




    /*------------------------------------------ function prev pour le bouton right---------------------------------*/
    const handleRight = () => {
        setSlider(prev => prev >= Sliderdata.length ? 1 : prev + 1)
    }
    /*------------------------------------------ function prev pour le bouton right---------------------------------*/










    return (

        <>

    <div className={isDark ? "dark" : ""}>


            <div className=' w-full h-[100vh] flex items-center justify-center relative bg-black   dark:shadow-[inset_0_0_80px_#00f0ff,inset_0_0_150px_#ff2d9b]'>


                <button onClick={toggleDark} className='text-white inline w-[10vw] border-2 border-b-cyan-400 absolute top-30 '>
                    {isDark ? "☀️ Neon" : "🌙 Normal"}
                </button>




                <div className='w-[25%] h-[32%]   rounded-md relative flex justify-center items-center   ' >


                    <span className='absolute text-amber-50 z-50 bottom-[250px]  dark:font-bold  dark:text-cyan-400 dark:drop-shadow-[0_0_8px_#00f0ff]'> {Slider}  /  {Sliderdata.length}</span>



                    <img src={`src/images/img-${Slider}.jpg`} alt='images ' className='rounded-md z-10 w-[100%] h-[100%] dark: border-2 dark:border-cyan-400 dark:shadow-[0_0_20px_#00f0ff,0_0_40px_#00f0ff]'/>


                    <span className='z-10 rounded h-[14%] w-[55%]  flex items-center justify-center font-semibold absolute top-0 right-0 bg-amber-50 shadow-gray-800 shadow-2xl  sm:w-[55%] md:w-[45%] lg:w-[40%] dark:font-semibold dark:absolute dark:top-0 dark:right-0
                     dark;:bg-gray-950 dark:text-pink-400
                       dark:border-2 darK:border-pink-500
                       darK:shadow-[0_0_10px_#ff2d9b,0_0_25px_#ff2d9b]
                       dark:drop-shadow-[0_0_6px_#ff2d9b]'>{Sliderdata.find(obj =>obj.id === Slider).title}</span>
                </div>



                <div className=' flex w-full] justify-between  items-center absolute h-[5%] w-[40%]'>
                    <div className='border-2 border-amber-50 w-[50px] h-[50px] bg-amber-50 flex items-center justify-center  rounded-full cursor-pointer active:bg-amber-400 active:border-none
                     dark:bg-cyan-400
                        dark:rounded-full darK:cursor-pointer
                        dark:shadow-[0_0_10px_#00f0ff,0_0_25px_#00f0ff]
                        dark:hover:bg-cyan-50 dark:hover:shadow-[0_0_20px_#00f0ff,0_0_50px_#00f0ff]
                         dark:active:bg-cyan-300
                          transition-all duration-300'>
                        <img src={arrowLeft} alt='bottomLeft left' className='w-[30px]' onClick={handleLeft}/>
                    </div>



                    <div className='border-2 border-amber-50 w-[50px] h-[50px] bg-amber-50  flex items-center justify-center rounded-full cursor-pointer active:bg-amber-400 active:border-none
                    dark:bg-cyan-400
                        dark:rounded-full darK:cursor-pointer
                        dark:shadow-[0_0_10px_#00f0ff,0_0_25px_#00f0ff]
                        dark:hover:bg-cyan-50 dark:hover:shadow-[0_0_20px_#00f0ff,0_0_50px_#00f0ff]
                         dark:active:bg-cyan-300
                          transition-all duration-300'>
                        <img src={arrowright} alt='bottomLeft left ' className='w-[30px]' onClick={handleRight} />
                    </div>
                </div>

            </div>

    </div>
        </>


    )
}