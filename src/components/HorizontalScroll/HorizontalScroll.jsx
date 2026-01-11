import React, {useRef, useState} from "react"
import './HorizontalScroll.css'
import double_left from '../../assets/double_left.png'
import double_right from '../../assets/double_right.png'

const ITEM_WIDTH = 550

const HorizontalScroll = ({children}) => { 
    const [scrollPosition, setScrollPosition] = useState(0)
    const containerRef = useRef()

    const handleScroll = (scrollAmount) => {
        if (containerRef.current) {
            containerRef.current.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
    } 

    return ( 
    <div className="scroll-wrapper">
        <button className="scroll-btn left" onClick={() => handleScroll(-ITEM_WIDTH)}>
            <img src={double_left} alt="Left" />
        </button>
        
        <div className="container" ref={containerRef}>
            {children}
        </div>
        
        <button className="scroll-btn right" onClick={() => handleScroll(ITEM_WIDTH)}>
            <img src={double_right} alt="Right" />
        </button>
    </div>
    )
}

export default HorizontalScroll