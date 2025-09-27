import React from "react"


export default function Meme () {

    // let url 
    const [memeImage, setMemeImage] =  React.useState({
        topText: "",
        bottomText: "",
        randomImage: "https://fcb-abj-pre.s3.amazonaws.com/img/jugadors/MESSI.jpg",
    })

    const [allMemes, setAllMemes] = React.useState([])


     React.useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(res => res.json())
            .then(data => setAllMemes(data.data.memes))
    }, [])

    console.log(allMemes)


    function handleChange(event) {
         const {name, value, type} = event.target
         setMemeImage(prevMeme => {
            return {
                ...prevMeme,
                [name]: value
            }
         })
    }
   

   
    function getMemeImage() {
        const memesArray = allMemes
        const randomNumber = Math.floor(Math.random() * memesArray.length)
        const url = memesArray[randomNumber].url
        setMemeImage(prevMeme => {
            return {
                ...prevMeme,
                randomImage: url
            }
        })


        // url = memesArray[randomNumber].url
        // console.log(url);
    }



    return (
        <main>
            <div className="form">
                <input
                    type="text"
                    placeholder="Top-text"
                    className="form-input"
                    name="topText"
                    value={memeImage.topText}
                    onChange={handleChange}
                />
                <input 
                    type="text"
                    placeholder=" Bottom-text"
                    className="form-input"
                    name="bottomText"
                    value= {memeImage.bottomText}
                    onChange={handleChange}
                />
                <button className="form-button" onClick={getMemeImage}>Get a new meme image </button>
            </div>
            <div className="meme">
                <img src={memeImage.randomImage} className="meme-image" />
                <h2 className="meme-text top">{memeImage.topText}</h2>
                <h2 className="meme-text bottom">{memeImage.bottomText}</h2>
            </div>
        </main>
    )
}