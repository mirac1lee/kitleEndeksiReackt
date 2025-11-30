import { useState } from 'react';
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import './style.css';


function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState(null);

  return (
    <>
    <form
      onSubmit={(e) =>{
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        const {height, weight} = data;

        const normalizeHeight = height.replace(',','.');
        const normalizeWeight = weight.replace(',','.');

        const numHeight = Number(normalizeHeight);
        const numWeight = Number(normalizeWeight);

        if (!numHeight || !numWeight || numHeight <= 0 || numWeight <= 0) {
          setMessage("Lutfen gecerli degerler giriniz.");
          return;
        }

        if (numHeight > 3 || (numHeight > 1 && !height.includes('.') && !height.includes(','))) {
          setMessage("Lutfen boyunuzu metre cinsinden giriniz. Örn: 1.75 veya 1,75");
          return;
        }

        const IBM = numWeight / (numHeight * numHeight);

        const roundedIBM = IBM.toFixed(2);
        
        if (IBM < 18.5) {
          setMessage(`VKİ (${roundedIBM}): zayıfsınız.`);
        } else if (IBM >= 18.5 && IBM < 24.9) {
          setMessage(`VKİ (${roundedIBM}): normal kilodasınız.`);
        } else if (IBM >= 25 && IBM < 29.9) {
          setMessage(`VKİ (${roundedIBM}): kilolusunuz.`);
        } else {
          setMessage(`VKİ (${roundedIBM}): obezsiniz.`);
        }
        return;
        }
      }
    > 
    <div className='container'>
        <div className='header'>
          <h1>Vücut Kitle İndeksini Hesaplayalım Mı? 🤩 </h1>
        </div>
        <div className='inputs'>
          <div className='height'>  
            <input name= "height" type="text" placeholder="Boyunuz(Örn: 1.63)"/>
          </div>
          <div className='weight'> 
            <input name="weight" type="text" placeholder="Kilonuz(Örn: 65)"/>
          </div>
          <div className='btn'>   
            <button type="submit">Hesapla</button>
          </div>
        </div>  
    </div> 
      </form>
      {message && <p className='message'>{message}</p>}
    </>
  );
}

export default App;
