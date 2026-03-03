type MenuItem = {
  nombre: string;
  descripcion: string;
  precio: string;
};

type MenuSection = {
  categoria: string;
  items: MenuItem[];
};

const menus: MenuSection[] = [
  {
    categoria: 'Entradas',
    items: [
      {
        nombre: 'Bruschetta Clásica',
        descripcion: 'Pan tostado con tomate fresco, albahaca y aceite de oliva.',
        precio: '$6.50'
      },
      {
        nombre: 'Sopa del Día',
        descripcion: 'Preparada con vegetales de temporada y toque casero.',
        precio: '$5.90'
      }
    ]
  },
  {
    categoria: 'Platos Fuertes',
    items: [
      {
        nombre: 'Lasaña Artesanal',
        descripcion: 'Capas de pasta fresca con salsa bolognesa y queso gratinado.',
        precio: '$14.90'
      },
      {
        nombre: 'Salmón al Limón',
        descripcion: 'A la plancha con puré de papa rústico y vegetales salteados.',
        precio: '$18.50'
      },
      {
        nombre: 'Risotto de Hongos',
        descripcion: 'Arroz cremoso con mezcla de hongos y parmesano.',
        precio: '$13.75'
      }
    ]
  },
  {
    categoria: 'Postres',
    items: [
      {
        nombre: 'Cheesecake de Frutos Rojos',
        descripcion: 'Base crujiente con salsa de frutos rojos naturales.',
        precio: '$6.80'
      },
      {
        nombre: 'Brownie con Helado',
        descripcion: 'Brownie tibio de chocolate servido con helado de vainilla.',
        precio: '$7.20'
      }
    ]
  },
  {
    categoria: 'Bebidas',
    items: [
      {
        nombre: 'Limonada de Hierbabuena',
        descripcion: 'Refrescante y natural, preparada al momento.',
        precio: '$3.90'
      },
      {
        nombre: 'Café Espresso',
        descripcion: 'Intenso y aromático, ideal para cerrar tu comida.',
        precio: '$2.80'
      }
    ]
  }
];

function App() {
  return (
    <main className="menu-page">
      <header className="hero">
        <p className="kicker">Restaurante Sabor & Arte</p>
        <h1>Menú de Comida</h1>
        <p>
          Descubre nuestras especialidades hechas con ingredientes frescos y mucho cariño.
        </p>
      </header>

      <section className="menu-grid" aria-label="Categorías del menú">
        {menus.map((seccion) => (
          <article className="menu-card" key={seccion.categoria}>
            <h2>{seccion.categoria}</h2>
            <ul>
              {seccion.items.map((item) => (
                <li key={item.nombre}>
                  <div>
                    <h3>{item.nombre}</h3>
                    <p>{item.descripcion}</p>
                  </div>
                  <span>{item.precio}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
