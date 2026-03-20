import styles from './UpgradeCard.module.css'

const PopupText = (popup_string) => {
	return (
		<p className={styles.popup}>{popup_string}</p>
	);
}


const UpgradeCard = ({name, cost, description, tps, count}) => {
	return (
		<div className={styles.upgrade_container}>
			<div className={styles.separation}>
				<div>
					<p className={styles.upgrade_name}>{name}</p>
					<p className={styles.upgrade_cost}>${cost}</p>
					<p className={styles.upgrade_tps}>{tps} trash per second</p>
				</div>

				{/* <p className={styles.upgrade_desc}>"{description}"</p> */}
				<p className={styles.upgrade_count}>Owned: {count}</p>
			</div>
		</div>
	);
}
 
export default UpgradeCard;