const form = document.querySelector('form');

form.addEventListener('submit', (e)=>{
	e.preventDefault()
	const height = parseInt(document.querySelector('#height').value);
	const weight = parseInt(document.querySelector('#weight').value);
	const reseult = document.querySelector('.result');

	if(height === '' || height < 0 || isNaN(height)){
		reseult.textContent = `Please Enter a valid height ${height}`;
	}else if( weight === '' || weight < 0 || isNaN(weight)){
		reseult.textContent = `Please Enter a valid weight ${height}`;
	}else{
		const bmi = (weight / ((height * height)/ 10000)).toFixed(2);
		if(bmi < 18.2){
			reseult.textContent = `Under weight ${bmi}`
		}else if(bmi > 18.2 && bmi < 24.9){
			reseult.textContent = `Normal Range ${bmi}`
		}else if(bmi > 24.9){
			reseult.textContent = `overweight ${bmi}`
		}
	}

})