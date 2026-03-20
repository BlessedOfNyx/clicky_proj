import toast, { Toaster } from 'react-hot-toast'
import { useState, useEffect } from 'react'
import RacImg from '../assets/Fat_Raccoon.png'
import styles from './ClickerGame.module.css'
import UpgradeCard from '../props/UpgradeCard'


const Dispensers = [
	{ id: 'bin', name: 'Trash Bin', baseCost: 10, trashPerSec: 1,
		desc: "Provides a steady stream of pizza crusts."
	},
	{ id: 'park', name: 'Park Litter', baseCost: 100, trashPerSec: 2,
		desc: "Bred crumbs with the occasional pet treats."
	},
	{ id: 'dump', name: 'Restaurant Dumpster', baseCost: 1000, trashPerSec: 5,
		desc: "Disposed fancy food is still fancy."
	},
	{ id: 'truck', name: 'Garbage Truck', baseCost: 5000, trashPerSec: 10,
		desc: "Meals on wheels."
	},
	{ id: 'landfill', name: 'Landfill', baseCost: 10000, trashPerSec: 15,
		desc: "Exotic food from all over colated in one place."
	}
];


const ClickerGame = () => {
	const notifyMaxSize = () => toast('Your raccoon is at max size!');
	const [trash, setTrash] = useState(0);
	const [dispCount, setDispCount] = useState({ bin: 0, park: 0, dump: 0, truck: 0, landfill: 0 });
  	const [racSize, setRacSize] = useState(75);

	const trashPerSec = Dispensers.reduce((acc, b) => acc + (dispCount[b.id] * b.trashPerSec), 0)
	const racSizeMax = 750;

	// Adds trash per second every 100ms
	useEffect(()=>{
		const timer = setInterval(() => {
			setTrash((prev) => prev + trashPerSec / 10);
		}, 100);

	}, [trashPerSec])

	useEffect(() => {
		if (racSize < racSizeMax){
			setRacSize(prevSize => prevSize + 0.1);
		}
	}, [trash])

	const handleClick = () => {
		setTrash(prev => prev + 1);
		if (racSize < racSizeMax){
			setRacSize(prevSize => prevSize + 0.3);
		}
		else{
			notifyMaxSize()
		}
	}

	const buyDispenser = (dispenser) => {
		const cost = Math.floor(dispenser.baseCost * Math.pow(1.15, dispCount[dispenser.id]));
		if (trash >= cost) {
			setTrash(prev => prev - cost)
			setDispCount(prev => ({...prev, [dispenser.id] : prev[dispenser.id] + 1}))
			if (racSize > 75){

				setRacSize(prevSize => prevSize * 0.9 )
			}
		}
	}

	return (
		<div className={styles.full_BG}>
			<div className={styles.instructions}>
				<p className={styles.instruction_text}>Feed the starving raccoon by clicking on it!</p>
				<p className={styles.instruction_text}>Buy upgrade below that feeds it automatically!</p>
				<h1>Trash eaten:</h1>
				<h1>{Math.floor(trash).toLocaleString()}</h1>
			</div>
			<div>
				<img className={styles.raccoon} src={RacImg} style={{ width:`${racSize}px`}} onClick={handleClick}/>
			</div>
			<Toaster position="bottom-center"/>

			<div className={styles.store}>
				{Dispensers.map((b) => {
					const cost = Math.floor(b.baseCost * Math.pow(1.15, dispCount[b.id]));
					const canAfford = trash >= cost;
          
					return (
						<button className={styles.store_button} key={b.id} onClick={() => buyDispenser(b)} disabled={!canAfford}>
							<UpgradeCard name={b.name} cost={cost} description={b.desc} tps={b.trashPerSec} count={dispCount[b.id]}/>
						</button>
					);
				})}
			</div>

			
		</div>
	);
}

export default ClickerGame;