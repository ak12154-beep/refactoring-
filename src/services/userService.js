export function getUsers() {
  return fetch('https://jsonplaceholder.typicode.com/users')
	.then((response) => {
		if (!response.ok) {
			throw new Error('response was not ok');
		}
		return response.json();
	})
	.catch((error) => {
		console.error(error)
		throw error;
	});
}