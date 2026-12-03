import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import MenuItem from "./components/MenuItem.jsx";

const menuItemInicial = {
    id: 1,
    iceCream: {
        id: 3,
        name: "Mora silvestre",
        imagePath: "/images/mora.svg",
    },
    price: 12,
    description: "Mora de Ambato con un toque de limón.",
    inStock: true,
};
const App = () => {
    const [menuItem, setMenuItem] = useState(menuItemInicial);
    const [avisos, setAvisos] = useState(0);
    const handleSoldOut = () => {
        setMenuItem({ ...menuItem, inStock: false });
        setAvisos((prev) => prev + 1);
    };
    return (
        <>
            <main>
                <Header avisos={avisos} />
                <Panel title="Sabores de hoy">
                    <MenuItem
                        menuItem={menuItem}
                        onSoldOut={handleSoldOut}
                    />
                </Panel>
            </main>
            <Footer />
        </>
    );
};
export default App;