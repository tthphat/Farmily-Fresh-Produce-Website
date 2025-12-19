// Tính số sao
export function renderStars(ratingScore) {
	const stars = [];
	for(let i = 0; i < 5; i++) {
		if(ratingScore >= 1) {
			stars.push(<i key={stars.length} className="bi bi-star-fill"></i>);
		}
		else if(ratingScore >= 0.5) {
			stars.push(<i key={stars.length} className="bi bi-star-half"></i>);
		}
		else {
			stars.push(<i key={stars.length} className="bi bi-star"></i>);
		}
		ratingScore -= 1;
	}
	return stars;
}