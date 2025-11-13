import Card from '@/components/Card';

async function loadUsersSSG() {
  const res = await fetch('https://reqres.in/api/users',
    {
      headers: {
        'x-api-key': 'reqres-free-v1'
      },
      cache: 'force-cache' // Siempre cacheado, se genera en build time
    });
  return res.json();
}


export default async function HomePage() {
  
  const usuarios = await loadUsersSSG();

  console.log(usuarios);

  return (
    <>
    {
      usuarios.data.map(user => (
        <Card key={user.id} name={user.first_name + " " + user.last_name} email={user.email} photo={user.avatar}></Card>
      ))
    }
    </>
  );
  

}