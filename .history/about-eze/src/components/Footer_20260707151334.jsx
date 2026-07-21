import '../App.css';
import Ficon from '../assets/f-icon.png';
import Linked from '../assets/link-icon.png';
import Github from '../assets/git-icon.png'


export default  function Footer() {
    return(
        <>
    <footer>
      <main>
          <hr style={{backgroundColor:'white', height:'5px', maxWidth:'800px', marginInline:'auto'}}/>
        <div style={{backgroundColor:'#04060f', borderTop:'10px solid black', marginBlock:'50px', paddingBlock:'20px',paddingInline:'50px', display:'flex', justifyContent:'space-between'}}>
          <div className="social-bounce" style={{width:'30px'}}><img style={{width:'100%', filter:'invert(1)'}} src={Ficon} /></div>
          <div className="social-bounce" style={{width:'30px'}}><img style={{width:'100%', filter:'invert(1)'}} src={Linked} /></div>
          <div className="social-bounce" style={{width:'30px'}}><img style={{width:'100%', filter:'invert(1)'}} src={Github} /></div>

        </div>
      </main>
    </footer>
        </>
    )
}