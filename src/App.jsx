import { use, useCallback, useEffect, useState, useRef } from 'react'
import './App.css'

function App() {
  const [numbers, setNumbers] = useState(false)
  const [characters, setCharacters] = useState(false)
  const [lengths, setLength] = useState(5)
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState("Copy!")



  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numbers) str += "0123456789"
    if (characters) str += "!@#$%^&*()[]{}"

    for (let i = 1; i <= lengths; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [lengths, characters, numbers, password])

  useEffect(() => { passwordGenerator() }, [lengths, numbers, characters, setPassword])

  const passwordRef = useRef(null)

  const copyPassClipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)

    setCopied("Copied!")

    setTimeout(() => {
      setCopied("Copy!")
    }, 1500)
  }, [password])

  return (
    <>
      <div id="outter">
        <h1 id='heading'>Password Generator</h1>
        <div id='bottomcontainer'>
          <div id='passwordlayout' className='slidercontainer'>
            <input type='text' value={password} placeholder='Password' readOnly ref={passwordRef}/>
            <button onClick={copyPassClipboard} id={copied === "Copied!"?"btncopied":"btncopy"}>{copied}</button>
          </div>
          <div id='sliderlayout' className='slidercontainer'>
              <input type="range" min={6} max={100} value={lengths} id='slider' onChange={(e) => { setLength(e.target.value) }} />
              <label htmlFor="slider">Length: {lengths}</label>
          </div>
          <div id="checkbox" className='slidercontainer'>
              <input type="checkbox" id="numbers" onClick={() => { setNumbers((prev) => !(prev)) }} />
              <label htmlFor="numbers">Number</label>
              <input type="checkbox" id="characters" onClick={() => setCharacters((prev) => !(prev))} />
              <label htmlFor="characters">Character</label>
              <br />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
