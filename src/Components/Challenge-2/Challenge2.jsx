
import './Challenge2.css'
import cat from './cat-image.jpg';
import api from './api.js';



const Contact = () =>{
    return (
        <div className="page-layout">
            <aside className="sidebar">
                <h2>My App</h2>
                <nav>
                    <ul>
                        <li><a href="#">Dashboard</a></li>
                        <li className="active"><a href="#">Contacts</a></li>
                        <li><a href="#">Messages</a></li>
                        <li><a href="#">Settings</a></li>
                    </ul>
                </nav>
            </aside>
            <main className="main-content">
                <div className='contact-container'>
                    {api && api.map((item =>(
                        <article className="contact-card" key={item.id}>
                            <img src={cat} alt='cat'/>
                            <h5>{item.name}</h5>
                            <div className="info-group">
                                <p>&#128222;</p>
                                <p className='info'>{item.phone}</p>
                            </div>
                            <div className="info-group">
                                <p>&#9993;</p>
                                <p className='info'>{item.email}</p>
                            </div>
                        </article>
                    )))}
                </div>
            </main>
        </div>
    );
}

export default Contact;