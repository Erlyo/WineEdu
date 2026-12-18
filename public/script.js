const map = document.getElementById('map');

async function showMap(country) {
	const response = await fetch(`maps/${country}.svg`);
	const svg = await response.text();
	map.innerHTML = svg;
}

showMap('italy');
