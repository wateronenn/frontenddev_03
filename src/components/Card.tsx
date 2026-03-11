import styles from './card.module.css'
import Image from 'next/image'


export default function Card(){
    return(
        <div className={styles.card}>
            <div className={styles.cardimg}>
                <Image src={'/img/AquaHall.jpg'}
                alt ='Product Picture'
                fill
                />
            </div>
            <div className={styles.cardText}>
                    <h1 style={{color:'blue', fontStyle:"oblique"}}> Aqua Hall</h1>
                    <h3> conference hall for concert, show and musical entertainment </h3>
            </div>
        </div>
    );
}